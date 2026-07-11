import React, { useState, useEffect } from "react";
import { COLORS } from "./constantsAdmin";
import { Btn, Card, PageNote } from "./SharedUIAdmin";
import { api } from "./apiAdmin";
import {
    Undo2, Redo2, Bold, Italic, Underline, ChevronDown,
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Outdent, Indent, List, ListOrdered
} from "lucide-react";

// Định nghĩa CSS kiểu dáng Inline cho các nút công cụ soạn thảo
const btnStyle = {
    width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center",
    border: `1px solid ${COLORS.line}`, borderRadius: 6, background: "#fff",
    cursor: "pointer", color: COLORS.ink
};

// Đường vạch kẻ dọc phân chia các nhóm công cụ trên toolbar
const dividerStyle = {
    width: 1, height: 18, background: COLORS.line, margin: "0 4px"
};

// Bảng tùy chọn thả xuống (dropdown menu)
const dropdownListStyle = {
    position: "absolute", top: "100%", left: 0, marginTop: 4, zIndex: 10,
    background: "#fff", border: `1px solid ${COLORS.line}`, borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)", width: 140, padding: "4px 0"
};

// Phần tử con bên trong dropdown menu
const dropdownItemStyle = {
    padding: "6px 12px", fontSize: 13, cursor: "pointer", color: COLORS.ink
};

/**
 * Component PostForm - Biểu mẫu tạo mới hoặc chỉnh sửa bài viết (giao diện WYSIWYG Editor).
 * Cho phép viết tiêu đề, soạn thảo bài viết phong phú (in đậm, căn lề, màu sắc),
 * chọn danh mục và tải ảnh minh họa lên lưu trữ tạm thời tại client-side.
 * 
 * @param {Object} props
 * @param {string} props.mode - Chế độ biểu mẫu: 'add' (Tạo mới) hoặc 'edit' (Sửa)
 * @param {Object} props.initialData - Dữ liệu bài viết cần sửa (nếu có)
 * @param {Function} props.onCancel - Hàm hủy thao tác và quay lại danh sách
 * @param {Function} props.onSave - Hàm lưu bài viết (nháp/xuất bản) lên Backend
 */
export default function PostForm({ mode, initialData, onCancel, onSave }) {
    // Tham chiếu đến input file ẩn và khung soạn thảo contentEditable
    const fileInputRef = React.useRef(null);
    const editorRef = React.useRef(null);

    // Khởi tạo Form State tùy thuộc vào chế độ tạo mới hay sửa đổi
    const [form, setForm] = useState(() => {
        if (initialData) {
            return {
                title: initialData.title || "",
                categoryId: initialData.categoryId || "",
                content: initialData.content || "",
                status: initialData.published ? "Đã xuất bản" : "Bản nháp",
                allowComments: initialData.allowComments !== false,
                showHome: initialData.showHome !== false,
                imageUrl: initialData.imageUrl || ""
            };
        }
        return { title: "", categoryId: "", content: "", status: "Bản nháp", allowComments: true, showHome: true, imageUrl: "" };
    });

    // Các state quản lý UI của trình soạn thảo WYSIWYG
    const [activeHeading, setActiveHeading] = useState("Văn bản thường");
    const [headingDropdownOpen, setHeadingDropdownOpen] = useState(false);
    const [colorDropdownOpen, setColorDropdownOpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState("#374151");

    /**
     * Thực thi các lệnh định dạng văn bản tích hợp của trình duyệt (document.execCommand).
     * 
     * @param {string} command - Lệnh định dạng (bold, italic, justifyLeft, v.v.)
     * @param {string|null} value - Giá trị lệnh (màu sắc, thẻ heading, v.v.)
     */
    const execCmd = (command, value = null) => {
        document.execCommand(command, false, value);
        if (editorRef.current) {
            setForm(f => ({ ...f, content: editorRef.current.innerHTML }));
        }
    };

    /** Đổi kiểu thẻ Heading (h1, h2, h3, p) */
    const handleHeadingChange = (tag, label) => {
        execCmd("formatBlock", tag);
        setActiveHeading(label);
        setHeadingDropdownOpen(false);
    };

    /** Đổi màu chữ */
    const handleColorChange = (color) => {
        execCmd("foreColor", color);
        setSelectedColor(color);
        setColorDropdownOpen(false);
    };

    /**
     * Đọc tệp hình ảnh tải lên từ máy tính và chuyển thành chuỗi Base64.
     * Khắc phục lỗi ReferenceError của biến reader cũ.
     */
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert("Kích thước tệp tối đa là 5MB!");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                set("imageUrl", reader.result); // Lưu chuỗi Base64
            };
            reader.readAsDataURL(file);
        }
    };

    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [saving, setSaving] = useState(false);
    const isEdit = mode === "edit";

    // Tải danh sách danh mục để đối chiếu/hiển thị
    useEffect(() => {
        const fetchCats = async () => {
            try {
                const fetchedCats = await api.categories.getAll();
                setCategories(fetchedCats);
                if (initialData && initialData.categoryId) {
                    const matched = fetchedCats.find(c => Number(c.id) === Number(initialData.categoryId));
                    if (matched) {
                        setCategoryName(matched.name);
                    }
                }
            } catch (err) {
                console.error("Lỗi khi tải danh mục: ", err);
            }
        };
        fetchCats();
    }, [initialData]);

    // Đồng bộ nội dung vào khung soạn thảo contentEditable khi nạp dữ liệu ban đầu
    useEffect(() => {
        if (editorRef.current && initialData && initialData.content) {
            editorRef.current.innerHTML = initialData.content;
        }
    }, [initialData]);

    /** Hàm helper cập nhật form state */
    function set(field, value) { setForm((f) => ({ ...f, [field]: value })); }

    /**
     * Xử lý lưu bài viết.
     * Hỗ trợ tự động tạo danh mục mới nếu danh mục Admin gõ vào chưa tồn tại trong hệ thống.
     * 
     * @param {string} status - Trạng thái bài viết: "Bản nháp" hoặc "Đã xuất bản"
     */
    async function handleSave(status) {
        if (!form.title.trim()) {
            alert("Vui lòng nhập tiêu đề bài viết!");
            return;
        }

        setSaving(true);
        let finalCategoryId = null;
        const trimmedCat = categoryName.trim();

        if (trimmedCat) {
            // Kiểm tra danh mục gõ vào đã tồn tại chưa
            const matched = categories.find(c => c.name.toLowerCase() === trimmedCat.toLowerCase());
            if (matched) {
                finalCategoryId = matched.id;
            } else {
                // Tự động tạo danh mục mới
                try {
                    const newCat = await api.categories.create({
                        name: trimmedCat,
                        slug: trimmedCat.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "")
                    });
                    finalCategoryId = newCat.id;
                    setCategories(prev => [...prev, newCat]);
                } catch (err) {
                    alert("Lỗi khi tự động tạo danh mục mới: " + err.message);
                    setSaving(false);
                    return;
                }
            }
        }

        // Gọi hàm onSave của component cha
        onSave({
            ...form,
            status,
            categoryId: finalCategoryId ? Number(finalCategoryId) : null
        });
        setSaving(false);
    }

    return (
        <section>
            {/* Header và các nút lưu/xuất bản */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>{isEdit ? "Sửa bài viết" : "Viết bài mới"}</h1>
                <div style={{ display: "flex", gap: 8 }}>
                    <Btn variant="outline" onClick={onCancel} disabled={saving}>← Quay lại</Btn>
                    <Btn variant="outline" onClick={() => handleSave("Bản nháp")} disabled={saving}>💾 {saving ? "Đang lưu..." : "Lưu nháp"}</Btn>
                    <Btn variant="primary" onClick={() => handleSave("Đã xuất bản")} disabled={saving}>🚀 {saving ? "Đang xử lý..." : (isEdit ? "Cập nhật & xuất bản" : "Xuất bản")}</Btn>
                </div>
            </div>

            {/* Bố cục Grid chia thành 2 cột: Cột trái (Tiêu đề, Danh mục, Editor, Ảnh) và Cột phải (Cấu hình) */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
                <Card style={{ padding: 20 }}>
                    {/* Tiêu đề & Danh mục */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 16 }}>
                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Tiêu đề</label>
                            <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Nhập tiêu đề bài viết..." style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }} />
                        </div>
                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Danh mục</label>
                            <input
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                placeholder="Nhập tên danh mục..."
                                style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }}
                            />
                        </div>
                    </div>

                    {/* Nội dung soạn thảo */}
                    <div>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Nội dung</label>

                        {/* THANH CÔNG CỤ SOẠN THẢO (TOOLBAR) */}
                        <div style={{
                            display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center",
                            border: `1px solid ${COLORS.line}`, borderBottom: "none",
                            borderRadius: "9px 9px 0 0", padding: "8px 12px", background: "#fafbfd"
                        }}>
                            {/* Undo / Redo */}
                            <button type="button" onClick={() => execCmd("undo")} title="Hoàn tác" style={btnStyle}><Undo2 size={15} /></button>
                            <button type="button" onClick={() => execCmd("redo")} title="Làm lại" style={btnStyle}><Redo2 size={15} /></button>

                            <span style={dividerStyle} />

                            {/* Dropdown chọn kiểu văn bản (Heading) */}
                            <div style={{ position: "relative" }}>
                                <button
                                    type="button"
                                    onClick={() => setHeadingDropdownOpen(!headingDropdownOpen)}
                                    style={{
                                        display: "flex", alignItems: "center", gap: 6, background: "#fff",
                                        border: `1px solid ${COLORS.line}`, borderRadius: 6, padding: "4px 10px",
                                        fontSize: 12.5, cursor: "pointer", color: COLORS.ink, fontWeight: 500, height: 30
                                    }}
                                >
                                    <span>{activeHeading}</span>
                                    <ChevronDown size={12} color={COLORS.muted} />
                                </button>
                                {headingDropdownOpen && (
                                    <div style={dropdownListStyle}>
                                        <div onClick={() => handleHeadingChange("<p>", "Văn bản thường")} style={dropdownItemStyle}>Văn bản thường</div>
                                        <div onClick={() => handleHeadingChange("<h1>", "Tiêu đề 1")} style={{ ...dropdownItemStyle, fontWeight: "bold", fontSize: 16 }}>Tiêu đề 1</div>
                                        <div onClick={() => handleHeadingChange("<h2>", "Tiêu đề 2")} style={{ ...dropdownItemStyle, fontWeight: "bold", fontSize: 14.5 }}>Tiêu đề 2</div>
                                        <div onClick={() => handleHeadingChange("<h3>", "Tiêu đề 3")} style={{ ...dropdownItemStyle, fontWeight: "bold", fontSize: 13.5 }}>Tiêu đề 3</div>
                                    </div>
                                )}
                            </div>

                            <span style={dividerStyle} />

                            {/* Các nút in đậm, in nghiêng, gạch chân */}
                            <button type="button" onClick={() => execCmd("bold")} title="Chữ đậm" style={btnStyle}><Bold size={15} /></button>
                            <button type="button" onClick={() => execCmd("italic")} title="Chữ nghiêng" style={btnStyle}><Italic size={15} /></button>
                            <button type="button" onClick={() => execCmd("underline")} title="Gạch chân" style={btnStyle}><Underline size={15} /></button>

                            {/* Bộ chọn màu sắc chữ */}
                            <div style={{ position: "relative" }}>
                                <button
                                    type="button"
                                    onClick={() => setColorDropdownOpen(!colorDropdownOpen)}
                                    title="Màu chữ"
                                    style={{
                                        ...btnStyle,
                                        borderBottom: `3px solid ${selectedColor}`
                                    }}
                                >
                                    <span style={{ fontWeight: "bold", fontSize: 13, color: COLORS.ink }}>A</span>
                                </button>
                                {colorDropdownOpen && (
                                    <div style={{ ...dropdownListStyle, width: 120 }}>
                                        {[
                                            { name: "Mặc định", hex: "#374151" },
                                            { name: "Đỏ", hex: "#dc2626" },
                                            { name: "Xanh lá", hex: "#16a34a" },
                                            { name: "Xanh dương", hex: "#2563eb" },
                                            { name: "Cam", hex: "#ea580c" },
                                            { name: "Tím", hex: "#9333ea" }
                                        ].map(c => (
                                            <div
                                                key={c.hex}
                                                onClick={() => handleColorChange(c.hex)}
                                                style={{
                                                    ...dropdownItemStyle,
                                                    display: "flex", alignItems: "center", gap: 8
                                                }}
                                            >
                                                <span style={{ width: 12, height: 12, borderRadius: "50%", background: c.hex }} />
                                                <span>{c.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <span style={dividerStyle} />

                            {/* Căn lề */}
                            <button type="button" onClick={() => execCmd("justifyLeft")} title="Căn lề trái" style={btnStyle}><AlignLeft size={15} /></button>
                            <button type="button" onClick={() => execCmd("justifyCenter")} title="Căn lề giữa" style={btnStyle}><AlignCenter size={15} /></button>
                            <button type="button" onClick={() => execCmd("justifyRight")} title="Căn lề phải" style={btnStyle}><AlignRight size={15} /></button>
                            <button type="button" onClick={() => execCmd("justifyFull")} title="Căn đều hai bên" style={btnStyle}><AlignJustify size={15} /></button>

                            <span style={dividerStyle} />

                            {/* Thụt lề thụt dòng */}
                            <button type="button" onClick={() => execCmd("outdent")} title="Thụt lề trái" style={btnStyle}><Outdent size={15} /></button>
                            <button type="button" onClick={() => execCmd("indent")} title="Thụt lề phải" style={btnStyle}><Indent size={15} /></button>

                            <span style={dividerStyle} />

                            {/* Danh sách */}
                            <button type="button" onClick={() => execCmd("insertUnorderedList")} title="Danh sách chấm tròn" style={btnStyle}><List size={15} /></button>
                            <button type="button" onClick={() => execCmd("insertOrderedList")} title="Danh sách số" style={btnStyle}><ListOrdered size={15} /></button>
                        </div>

                        {/* VÙNG CHỨA NỘI DUNG SỬ DỤNG CONTENTEDITABLE (WYSIWYG) */}
                        <div
                            ref={editorRef}
                            contentEditable="true"
                            placeholder="Nhập nội dung bài viết..."
                            onInput={(e) => set("content", e.currentTarget.innerHTML)}
                            style={{
                                width: "100%", minHeight: 250, border: `1px solid ${COLORS.line}`,
                                borderRadius: "0 0 9px 9px", padding: "12px 14px", fontSize: 13.5,
                                background: "#fff", outline: "none", overflowY: "auto", boxSizing: "border-box",
                                color: COLORS.ink, lineHeight: 1.6
                            }}
                        />
                    </div>

                    {/* Tải ảnh bài viết */}
                    <div style={{ marginTop: 16 }}>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Chọn ảnh bài viết</label>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            style={{ display: "none" }}
                        />
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <Btn variant="outline" type="button" onClick={() => fileInputRef.current && fileInputRef.current.click()}>
                                🖼 Chọn ảnh
                            </Btn>
                            {form.imageUrl && (
                                <Btn variant="dangerOutline" type="button" onClick={() => set("imageUrl", "")}>
                                    🗑 Xóa ảnh
                                </Btn>
                            )}
                        </div>
                        <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 6 }}>JPG, PNG hoặc GIF. Kích thước tối đa 5MB</div>
                        
                        {/* Xem trước ảnh đại diện bài viết */}
                        {form.imageUrl && (
                            <div style={{ marginTop: 12, position: "relative", width: "100%", maxHeight: 200, overflow: "hidden", borderRadius: 8, border: `1px solid ${COLORS.line}` }}>
                                <img src={form.imageUrl} alt="Xem trước ảnh" style={{ width: "100%", height: "auto", display: "block", maxHeight: 200, objectFit: "cover" }} />
                            </div>
                        )}
                    </div>
                </Card>

                {/* Cột phải: Cấu hình trạng thái xuất bản và tùy chọn bình luận */}
                <Card style={{ padding: 18 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Trạng thái</h2>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 8 }}><input type="radio" name="status" checked={form.status === "Bản nháp"} onChange={() => set("status", "Bản nháp")} />Bản nháp</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 8 }}><input type="radio" name="status" checked={form.status === "Đã xuất bản"} onChange={() => set("status", "Đã xuất bản")} />Xuất bản</div>
                    
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: "18px 0 10px" }}>Tùy chọn</h2>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 8 }}><input type="checkbox" checked={form.allowComments} onChange={(e) => set("allowComments", e.target.checked)} />Cho phép bình luận</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 8 }}><input type="checkbox" checked={form.showHome} onChange={(e) => set("showHome", e.target.checked)} />Hiển thị trên trang chủ</div>
                </Card>
            </div>
        </section>
    );
}