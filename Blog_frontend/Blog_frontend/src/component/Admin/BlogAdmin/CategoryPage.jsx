import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, Btn, Th, Td, IconBtn, SearchInput } from "./SharedUIAdmin";

/**
 * Component CategoryPage - Trang quản lý danh mục bài viết (phía Admin).
 * Hiển thị bảng danh sách các danh mục, cung cấp chức năng tìm kiếm tại client-side,
 * và phân phối sự kiện Sửa/Xóa về Component cha.
 * 
 * @param {Object} props
 * @param {Array} props.categories - Danh sách danh mục từ backend gửi sang
 * @param {Function} props.openAddCategory - Hàm mở modal thêm danh mục
 * @param {Function} props.openEditCategory - Hàm mở modal sửa danh mục
 * @param {Function} props.deleteCategory - Hàm xóa danh mục theo ID
 */
export default function CategoryPage({ categories, openAddCategory, openEditCategory, deleteCategory }) {
    // State lưu giá trị ô tìm kiếm danh mục
    const [searchVal, setSearchVal] = useState("");
    
    // Từ khóa tìm kiếm chuyển sang chữ thường để so sánh không phân biệt hoa thường
    const keyword = searchVal.trim().toLowerCase();

    // Thực hiện lọc danh sách danh mục tại client-side dựa trên ID hoặc tên danh mục
    const filtered = categories.filter(c =>
        keyword === "" ||
        c.id.toString().includes(keyword) ||
        c.name.toLowerCase().includes(keyword)
    );

    return (
        <section>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Quản lý danh mục</h1>
            
            <Card>
                {/* Bộ lọc tìm kiếm và nút tạo mới danh mục */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }} />
                    <div style={{ display: "flex", gap: 8 }}>
                        <SearchInput
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Tìm kiếm danh mục..."
                        />
                        <Btn variant="primary" onClick={openAddCategory}>+ Thêm danh mục</Btn>
                    </div>
                </div>

                {/* Bảng danh sách danh mục */}
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                        <thead>
                            <tr><Th>ID</Th><Th>Tên danh mục</Th><Th>Số bài viết</Th><Th>Thao tác</Th></tr>
                        </thead>
                        <tbody>
                            {filtered.map((c) => (
                                <tr key={c.id}>
                                    <Td>{c.id}</Td>
                                    <Td>{c.name}</Td>
                                    {/* Số lượng bài viết thuộc danh mục, được tính toán trước ở component cha */}
                                    <Td>{c.count}</Td>
                                    <Td>
                                        {/* Nút sửa và nút xóa danh mục */}
                                        <IconBtn kind="edit" title="Sửa" onClick={() => openEditCategory(c)} />
                                        <IconBtn kind="del" title="Xóa" onClick={() => deleteCategory(c.id)} />
                                    </Td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Phần footer hiển thị thông tin số lượng dòng kết quả */}
                <div style={{ padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    Hiển thị {filtered.length > 0 ? 1 : 0} đến {filtered.length} của {categories.length} danh mục
                </div>
            </Card>
        </section>
    );
}