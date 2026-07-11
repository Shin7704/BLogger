import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, Th, Td, statusBadge, IconBtn, SearchInput } from "./SharedUIAdmin";

/**
 * Component CommentPage - Trang quản lý bình luận (phía Admin).
 * Cho phép xem danh sách toàn bộ bình luận của các bài viết, tìm kiếm thông tin
 * và thực hiện kiểm duyệt bằng cách xóa các bình luận không hợp lệ.
 * 
 * @param {Object} props
 * @param {Array} props.comments - Danh sách bình luận được đồng bộ từ backend
 * @param {Function} props.deleteComment - Hàm gọi API xóa bình luận theo ID
 */
export default function CommentPage({ comments, deleteComment }) {
    // State lưu từ khóa tìm kiếm bình luận
    const [searchVal, setSearchVal] = useState("");
    
    // Chuẩn hóa từ khóa tìm kiếm sang dạng chữ thường
    const keyword = searchVal.trim().toLowerCase();

    // Lọc danh sách bình luận dựa trên nhiều trường dữ liệu: ID, nội dung, tiêu đề bài viết, người bình luận, ngày đăng
    const filtered = comments.filter(c =>
        keyword === "" ||
        c.id.toString().includes(keyword) ||
        c.content.toLowerCase().includes(keyword) ||
        c.post.toLowerCase().includes(keyword) ||
        c.author.toLowerCase().includes(keyword) ||
        c.status.toLowerCase().includes(keyword) ||
        c.date.toLowerCase().includes(keyword)
    );

    return (
        <section>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Quản lý bình luận</h1>
            
            <Card>
                {/* Bộ lọc tìm kiếm bình luận */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }} />
                    <SearchInput
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                        placeholder="Tìm kiếm bình luận..."
                    />
                </div>

                {/* Bảng danh sách bình luận */}
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                        <thead>
                            <tr>
                                <Th>ID</Th><Th>Nội dung</Th><Th>Bài viết</Th><Th>Người bình luận</Th><Th>Trạng thái</Th><Th>Ngày bình luận</Th><Th>Thao tác</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((c) => (
                                <tr key={c.id}>
                                    <Td>{c.id}</Td>
                                    <Td>{c.content}</Td>
                                    <Td style={{ color: COLORS.blue }}>{c.post}</Td>
                                    <Td>{c.author}</Td>
                                    {/* Hàm statusBadge hiển thị nhãn màu sắc tương ứng với trạng thái duyệt */}
                                    <Td>{statusBadge(c.status)}</Td>
                                    <Td>{c.date}</Td>
                                    <Td>
                                        {/* Thao tác xóa bình luận */}
                                        <IconBtn kind="del" title="Xóa" onClick={() => deleteComment(c.id)} />
                                    </Td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer hiển thị số lượng */}
                <div style={{ padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    Hiển thị {filtered.length > 0 ? 1 : 0} đến {filtered.length} của {comments.length} bình luận
                </div>
            </Card>
        </section>
    );
}