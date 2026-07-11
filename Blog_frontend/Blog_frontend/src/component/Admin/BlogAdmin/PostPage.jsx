import React from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, SearchInput, Btn, Th, Td, statusBadge, IconBtn, badgeStyle } from "./SharedUIAdmin";

/**
 * Component PostDetailView - Hiển thị chi tiết nội dung một bài viết cụ thể ở giao diện quản trị.
 * Cung cấp thông tin chi tiết (tác giả, ngày đăng, trạng thái, nội dung, ảnh bìa) và các thao tác sửa/xóa nhanh.
 * 
 * @param {Object} props
 * @param {Object} props.selectedPost - Đối tượng bài viết đang được chọn
 * @param {Function} props.goTo - Hàm điều hướng trang quản trị
 * @param {Function} props.openEditPost - Hàm mở form chỉnh sửa bài viết
 * @param {Function} props.deletePost - Hàm xóa bài viết theo ID
 */
export function PostDetailView({ selectedPost, goTo, openEditPost, deletePost }) {
    return (
        <section>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Chi tiết bài viết</h1>
                <Btn variant="outline" onClick={() => goTo("bai-viet")}>← Quay lại</Btn>
            </div>
            
            {/* Bố cục Grid chia thành 2 cột: Cột trái (Nội dung) và Cột phải (Thông tin metadata & Thao tác) */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
                <Card style={{ padding: 20 }}>
                    <h2 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 10px" }}>{selectedPost.title}</h2>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5, color: COLORS.muted, marginBottom: 16 }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#c7cbe0" }} />
                        <span>{selectedPost.author}</span><span>·</span><span>📅 {selectedPost.date}</span><span>·</span>
                        <span style={badgeStyle(COLORS.blueLight, COLORS.blue)}>{selectedPost.category}</span>
                    </div>

                    {/* Hiển thị ảnh đại diện bài viết nếu có */}
                    {selectedPost.imageUrl ? (
                        <div style={{ width: "100%", maxHeight: 300, overflow: "hidden", borderRadius: 10, border: `1px solid ${COLORS.line}` }}>
                            <img src={selectedPost.imageUrl} alt={selectedPost.title} style={{ width: "100%", height: "auto", display: "block", maxHeight: 300, objectFit: "cover" }} />
                        </div>
                    ) : (
                        <div style={{ width: "100%", height: 260, borderRadius: 10, background: "linear-gradient(135deg,#dbe4f5,#c3d2ec)", display: "flex", alignItems: "center", justifyContent: "center", color: "#5b6b8c", fontSize: 13 }}>
                            Ảnh đại diện bài viết
                        </div>
                    )}
                    
                    {/* Nội dung bài viết */}
                    <p style={{ fontSize: 13.5, lineHeight: 1.7, color: "#374151", marginTop: 16, whiteSpace: "pre-wrap" }}>{selectedPost.content}</p>
                </Card>

                {/* Thẻ sidebar chứa Metadata và Nút tác vụ */}
                <Card style={{ padding: 18 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Thông tin bài viết</h2>
                    {[
                        ["ID", selectedPost.id],
                        ["Danh mục", selectedPost.category],
                        ["Tác giả", selectedPost.author],
                        ["Ngày đăng", selectedPost.date],
                    ].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "8px 0", borderBottom: "1px dashed " + COLORS.line }}>
                            <span style={{ color: COLORS.muted }}>{k}</span><span>{v}</span>
                        </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "8px 0" }}>
                        <span style={{ color: COLORS.muted }}>Trạng thái</span>{statusBadge(selectedPost.status)}
                    </div>

                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: "18px 0 10px" }}>Thao tác</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <Btn variant="outline" style={{ justifyContent: "center" }} onClick={() => openEditPost(selectedPost)}>✎ Chỉnh sửa</Btn>
                        <Btn
                            variant="dangerOutline"
                            style={{ justifyContent: "center" }}
                            onClick={() => {
                                deletePost(selectedPost.id);
                                goTo("bai-viet");
                            }}
                        >
                            🗑 Xóa bài viết
                        </Btn>
                    </div>
                </Card>
            </div>
        </section>
    );
}

// Giao diện chính danh sách Bài viết
import { useState } from "react";

/**
 * Component PostPage - Trang quản trị hiển thị danh sách toàn bộ các bài viết.
 * 
 * @param {Object} props
 * @param {Array} props.posts - Danh sách các bài viết
 * @param {Function} props.openNewPost - Hàm điều hướng tạo bài viết mới
 * @param {Function} props.viewPostDetail - Hàm xem chi tiết bài viết
 * @param {Function} props.openEditPost - Hàm chỉnh sửa bài viết
 * @param {Function} props.deletePost - Hàm xóa bài viết theo ID
 */
export default function PostPage({ posts, openNewPost, viewPostDetail, openEditPost, deletePost }) {
    // State lưu giá trị tìm kiếm
    const [searchVal, setSearchVal] = useState("");
    
    // Chuẩn hóa từ khóa tìm kiếm
    const keyword = searchVal.trim().toLowerCase();

    // Lọc danh sách bài viết tại client-side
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
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Quản lý bài viết</h1>
            <Card>
                {/* Header chứa ô tìm kiếm bài viết và nút tạo bài viết mới */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }} />
                    <div style={{ display: "flex", gap: 8 }}>
                        <SearchInput
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Tìm kiếm bài viết..."
                        />
                        <Btn variant="primary" onClick={openNewPost}>+ Viết bài mới</Btn>
                    </div>
                </div>

                {/* Bảng danh sách bài viết */}
                <div style={{ overflowX: "auto", maxHeight: "400px", overflowY: "auto", borderBottom: `1px solid ${COLORS.line}` }}>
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
                                        {/* Click vào tiêu đề bài viết để xem chi tiết */}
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
                
                {/* Footer thông tin phân trang/hiển thị */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    <span>Hiển thị {filtered.length > 0 ? 1 : 0} đến {filtered.length} của {posts.length} bài viết</span>
                </div>
            </Card>
        </section>
    );
}