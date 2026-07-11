import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Btn } from "./SharedUIAdmin";

/**
 * Component CategoryFormModal - Hộp thoại (Modal) nhập biểu mẫu thêm mới hoặc chỉnh sửa Danh mục bài viết.
 * 
 * @param {Object} props
 * @param {string} props.mode - Chế độ biểu mẫu: 'add' (Thêm mới) hoặc 'edit' (Cập nhật)
 * @param {Object} props.initialData - Dữ liệu ban đầu của danh mục (nếu ở chế độ 'edit')
 * @param {Function} props.onClose - Hàm gọi khi đóng/hủy hộp thoại
 * @param {Function} props.onSave - Hàm gọi để lưu dữ liệu danh mục lên backend
 */
export default function CategoryFormModal({ mode, initialData, onClose, onSave }) {
    // State lưu trữ dữ liệu trường nhập danh mục (tên danh mục)
    const [form, setForm] = useState(initialData || { name: "" });
    // State lưu trữ thông báo lỗi validation dữ liệu nhập vào
    const [errors, setErrors] = useState({});
    
    // Tiêu đề hiển thị động tùy theo chế độ thêm hay sửa
    const title = mode === "add" ? "Thêm danh mục" : "Sửa danh mục";

    /**
     * Hàm helper cập nhật giá trị của trường cụ thể trong form state.
     */
    function set(field, value) {
        setForm((f) => ({ ...f, [field]: value }));
    }

    /**
     * Kiểm tra tính hợp lệ của dữ liệu nhập (Validation).
     * @returns {boolean} True nếu hợp lệ, False nếu có lỗi
     */
    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = "Vui lòng nhập tên danh mục";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    /**
     * Xử lý gửi biểu mẫu khi nhấn lưu.
     */
    function handleSubmit() {
        if (!validate()) return;
        onSave(form);
    }

    return (
        // Khung nền xám mờ che phủ toàn bộ màn hình, nhấn ra ngoài sẽ đóng modal
        <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(15,20,40,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
            {/* Vùng hộp thoại chính, chặn sự kiện nổi bọt (stopPropagation) để click bên trong không bị đóng */}
            <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, width: 400, maxWidth: "100%", boxShadow: "0 20px 50px rgba(10,15,40,0.25)", overflow: "hidden" }}>
                
                {/* Header của Modal */}
                <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.line}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{title}</h2>
                    <button onClick={onClose} style={{ border: "none", background: "none", fontSize: 18, cursor: "pointer", color: COLORS.muted }}>✕</button>
                </div>
                
                {/* Body chứa Form nhập liệu */}
                <div style={{ padding: 20 }}>
                    <div style={{ marginBottom: 6 }}>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Tên danh mục</label>
                        <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nhập tên danh mục..." autoFocus style={{ width: "100%", border: `1px solid ${errors.name ? COLORS.red : COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }} />
                        {errors.name && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>{errors.name}</div>}
                    </div>
                </div>
                
                {/* Footer chứa nút Hủy và Lưu */}
                <div style={{ padding: "14px 20px", borderTop: `1px solid ${COLORS.line}`, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <Btn variant="outline" onClick={onClose}>Hủy</Btn>
                    <Btn variant="primary" onClick={handleSubmit}>{mode === "add" ? "Thêm danh mục" : "Lưu thay đổi"}</Btn>
                </div>
            </div>
        </div>
    );
}