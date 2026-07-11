import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, SearchInput, Btn, Th, Td, statusBadge, IconBtn } from "./SharedUIAdmin";

/**
 * Component Page - Trang "Tổng quan" của bảng điều khiển Admin (Dashboard Overview).
 * Hiển thị 4 thẻ số liệu thống kê cơ bản: Người dùng, Bài viết, Bình luận, Danh mục.
 * Đồng thời tích hợp bảng quản lý nhanh danh sách bài viết kèm tìm kiếm tại client-side.
 * 
 * @param {Object} props
 * @param {Array} props.users - Danh sách người dùng
 * @param {Array} props.posts - Danh sách bài viết
 * @param {Array} props.categories - Danh sách danh mục
 * @param {Array} props.comments - Danh sách bình luận
 * @param {Function} props.openNewPost - Hàm chuyển sang form tạo bài viết mới
 * @param {Function} props.viewPostDetail - Hàm chuyển sang trang xem chi tiết bài viết
 * @param {Function} props.openEditPost - Hàm chuyển sang form sửa bài viết
 * @param {Function} props.deletePost - Hàm gọi API xóa bài viết theo ID
 */
export default function Page({ users, posts, categories, comments, openNewPost, viewPostDetail, openEditPost, deletePost }) {
    // State lưu trữ từ khóa tìm kiếm bài viết
    const [searchVal, setSearchVal] = useState("");
    
    // Chuẩn hóa từ khóa tìm kiếm
    const keyword = searchVal.trim().toLowerCase();

    // Lọc bài viết theo ID, tiêu đề, danh mục, tác giả, trạng thái, ngày đăng
    const filtered = posts.filter(p =>
        keyword === "" ||
        p.id.toString().includes(keyword) ||
        p.title.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword) ||
        p.author.toLowerCase().includes(keyword) ||
        p.status.toLowerCase().includes(keyword) ||
        p.date.toLowerCase().includes(keyword)
    );

    return (
        <section>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Tổng quan</h1>

            {/* Khối GRID hiển thị 4 Thẻ thống kê nhanh */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 20 }}>
                {/* 1. Thẻ Người dùng */}
                <Card style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.blue }}>Người dùng</span>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.blueLight, color: COLORS.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👥</span>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6 }}>{users.length}</div>
                </Card>
                
                {/* 2. Thẻ Bài viết */}
                <Card style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.green }}>Bài viết</span>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.greenLight, color: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📄</span>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6 }}>{posts.length}</div>
                </Card>
                
                {/* 3. Thẻ Bình luận */}
                <Card style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.amber }}>Bình luận</span>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.amberLight, color: COLORS.amber, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>💬</span>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6 }}>{comments.length}</div>
                </Card>
                
                {/* 4. Thẻ Danh mục */}
                <Card style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.purple }}>Danh mục</span>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.purpleLight, color: COLORS.purple, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🗂️</span>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6 }}>{categories.length}</div>
                </Card>
            </div>

            {/* Bảng quản lý nhanh bài viết */}
            <Card style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Quản lý bài viết</h2>
                    <div style={{ display: "flex", gap: 8 }}>
                        <SearchInput
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Tìm kiếm bài viết..."
                        />
                        <Btn variant="primary" onClick={openNewPost}>+ Viết bài mới</Btn>
                    </div>
                </div>
                
                <div style={{ overflowX: "auto", maxHeight: "320px", overflowY: "auto", borderBottom: `1px solid ${COLORS.line}` }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                        <thead>
                            <tr>
                                <Th>STT</Th><Th>Tiêu đề</Th><Th>Danh mục</Th><Th>Tác giả</Th><Th>Trạng thái</Th><Th>Ngày đăng</Th><Th>Thao tác</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((p, index) => (
                                <tr key={p.id}>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        {/* Bấm vào tiêu đề để xem nhanh chi tiết bài viết */}
                                        <a onClick={() => viewPostDetail(p)} style={{ color: COLORS.ink, textDecoration: "none", cursor: "pointer" }}>
                                            {p.title}
                                        </a>
                                    </Td>
                                    <Td>{p.category}</Td>
                                    <Td>{p.author}</Td>
                                    <Td>{statusBadge(p.status)}</Td>
                                    <Td>{p.date}</Td>
                                    <Td>
                                        <IconBtn kind="edit" title="Sửa" onClick={() => openEditPost(p)} />
                                        <IconBtn kind="del" title="Xóa" onClick={() => deletePost(p.id)} />
                                    </Td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    <span>Hiển thị {filtered.length > 0 ? 1 : 0} đến {filtered.length} của {posts.length} bài viết</span>
                </div>
            </Card>
        </section>
    );
}