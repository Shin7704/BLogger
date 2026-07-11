import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, SearchInput, Th, Td } from "./SharedUIAdmin";

/**
 * Component FeedbackPage - Trang hiển thị và quản lý đóng góp ý kiến, phản hồi từ khách truy cập.
 * Cho phép tìm kiếm ý kiến, xem thông tin chi tiết qua hộp thoại modal và xóa phản hồi.
 * 
 * @param {Object} props
 * @param {Array} props.feedbacks - Danh sách phản hồi được lấy từ API Backend
 * @param {Function} props.deleteFeedback - Hàm gọi API xóa phản hồi theo ID
 */
export default function FeedbackPage({ feedbacks, deleteFeedback }) {
    // State lưu giá trị tìm kiếm
    const [searchVal, setSearchVal] = useState("");
    // State lưu phản hồi đang được chọn để hiển thị chi tiết trong Modal
    const [selectedFeedback, setSelectedFeedback] = useState(null);

    // Chuẩn hóa từ khóa tìm kiếm sang dạng chữ thường
    const keyword = searchVal.trim().toLowerCase();

    // Lọc danh sách phản hồi theo các trường: ID, Tên, Email, Chủ đề, Nội dung
    const filtered = feedbacks.filter(f =>
        keyword === "" ||
        f.id.toString().includes(keyword) ||
        f.name.toLowerCase().includes(keyword) ||
        f.email.toLowerCase().includes(keyword) ||
        f.subject.toLowerCase().includes(keyword) ||
        f.content.toLowerCase().includes(keyword)
    );

    return (
        <section>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px", color: COLORS.navy }}>Quản lý đóng góp ý kiến</h1>

            <Card>
                {/* Header hiển thị tổng số dòng kết quả lọc và ô tìm kiếm */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: COLORS.navy }}>Danh sách đóng góp ({filtered.length})</h2>
                    <SearchInput
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                        placeholder="Tìm kiếm ý kiến đóng góp..."
                    />
                </div>

                {/* Bảng danh sách ý kiến đóng góp */}
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                        <thead>
                            <tr>
                                <Th>ID</Th>
                                <Th>Họ và tên</Th>
                                <Th>Email</Th>
                                <Th>Chủ đề</Th>
                                <Th>Nội dung</Th>
                                <Th>Ngày gửi</Th>
                                <Th>Thao tác</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <Td colSpan={7} style={{ textAlign: "center", color: COLORS.muted, padding: "24px" }}>
                                        Không tìm thấy đóng góp ý kiến nào.
                                    </Td>
                                </tr>
                            ) : (
                                filtered.map((f) => (
                                    // Bấm vào cả hàng sẽ kích hoạt modal xem chi tiết
                                    <tr key={f.id} style={{ cursor: "pointer" }} onClick={() => setSelectedFeedback(f)}>
                                        <Td>{f.id}</Td>
                                        <Td style={{ fontWeight: 600 }}>{f.name}</Td>
                                        <Td>{f.email}</Td>
                                        <Td style={{ color: COLORS.blue, fontWeight: 500 }}>{f.subject}</Td>
                                        {/* Cắt ngắn bớt nội dung phản hồi hiển thị trên bảng */}
                                        <Td style={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            {f.content}
                                        </Td>
                                        <Td>{f.createdAt ? new Date(f.createdAt).toLocaleString("vi-VN") : "Chưa rõ"}</Td>
                                        {/* Cột thao tác: StopPropagation để không bị kích hoạt sự kiện click của hàng <tr> */}
                                        <Td onClick={e => e.stopPropagation()}>
                                            <button
                                                title="Xem chi tiết"
                                                onClick={() => setSelectedFeedback(f)}
                                                style={{
                                                    padding: "5px 10px",
                                                    background: COLORS.blueLight,
                                                    color: COLORS.blue,
                                                    border: "none",
                                                    borderRadius: 6,
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                    marginRight: 6
                                                }}
                                            >
                                                Xem
                                            </button>
                                            <button
                                                title="Xóa ý kiến này"
                                                onClick={() => deleteFeedback(f.id)}
                                                style={{
                                                    padding: "5px 10px",
                                                    background: COLORS.redLight,
                                                    color: COLORS.red,
                                                    border: "none",
                                                    borderRadius: 6,
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                    cursor: "pointer"
                                                }}
                                            >
                                                Xóa
                                            </button>
                                        </Td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    <span>Hiển thị {filtered.length} đóng góp ý kiến</span>
                </div>
            </Card>

            {/* Modal xem chi tiết đóng góp ý kiến khi được bấm chọn */}
            {selectedFeedback && (
                <div
                    onClick={() => setSelectedFeedback(null)}
                    style={{
                        position: "fixed",
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: "rgba(11, 20, 55, 0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 9999,
                        padding: 20
                    }}
                >
                    <div
                        onClick={e => e.stopPropagation()}
                        style={{
                            background: "#fff",
                            borderRadius: 14,
                            width: "100%",
                            maxWidth: 500,
                            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                            overflow: "hidden"
                        }}
                    >
                        {/* Modal Header */}
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${COLORS.line}` }}>
                            <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy }}>Chi tiết ý kiến đóng góp #{selectedFeedback.id}</span>
                            <button
                                onClick={() => setSelectedFeedback(null)}
                                style={{ border: "none", background: "none", fontSize: 18, cursor: "pointer", color: COLORS.muted }}
                            >
                                ✕
                            </button>
                        </div>
                        {/* Modal Body */}
                        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
                            <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 3 }}>Người gửi</span>
                                <span style={{ fontSize: 14, color: COLORS.ink, fontWeight: 600 }}>{selectedFeedback.name}</span>
                            </div>
                            <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 3 }}>Địa chỉ Email</span>
                                <span style={{ fontSize: 14, color: COLORS.ink }}>{selectedFeedback.email}</span>
                            </div>
                            <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 3 }}>Chủ đề</span>
                                <span style={{ fontSize: 14, color: COLORS.blue, fontWeight: 600 }}>{selectedFeedback.subject}</span>
                            </div>
                            <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 3 }}>Nội dung chi tiết</span>
                                <p style={{
                                    fontSize: 13.5,
                                    color: COLORS.ink,
                                    background: COLORS.bg,
                                    padding: 12,
                                    borderRadius: 8,
                                    margin: 0,
                                    lineHeight: 1.6,
                                    whiteSpace: "pre-wrap",
                                    maxHeight: 200,
                                    overflowY: "auto"
                                }}>
                                    {selectedFeedback.content}
                                </p>
                            </div>
                            <div>
                                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 3 }}>Thời gian gửi</span>
                                <span style={{ fontSize: 13, color: COLORS.muted }}>
                                    {selectedFeedback.createdAt ? new Date(selectedFeedback.createdAt).toLocaleString("vi-VN") : "Chưa rõ"}
                                </span>
                            </div>
                        </div>
                        {/* Modal Footer */}
                        <div style={{ display: "flex", justifyContent: "flex-end", padding: "12px 24px", borderTop: `1px solid ${COLORS.line}`, background: COLORS.bg }}>
                            <button
                                onClick={() => setSelectedFeedback(null)}
                                style={{
                                    padding: "8px 16px",
                                    background: "#fff",
                                    border: `1px solid ${COLORS.line}`,
                                    borderRadius: 8,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: COLORS.ink,
                                    cursor: "pointer"
                                }}
                            >
                                Đóng lại
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
