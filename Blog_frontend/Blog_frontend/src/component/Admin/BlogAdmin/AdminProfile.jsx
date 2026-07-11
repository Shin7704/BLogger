import React from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote } from "./SharedUIAdmin";

/**
 * Component AdminProfilePage - Trang hiển thị thông tin cá nhân của Quản trị viên đang đăng nhập.
 * 
 * @param {Object} props
 * @param {Object} props.currentAdmin - Đối tượng chứa thông tin Admin hiện tại (lấy từ Session)
 */
export default function AdminProfilePage({ currentAdmin }) {
    // Trích xuất các thuộc tính từ đối tượng currentAdmin, gán giá trị mặc định nếu rỗng
    const username = currentAdmin?.username || "Admin";
    const email = currentAdmin?.email || "admin@example.com";
    const role = currentAdmin?.admin ? "Quản trị viên" : "Nhân viên";
    
    // Định dạng ngày tạo tài khoản thành chuỗi tiếng Việt tường minh
    const createdAt = currentAdmin?.createdAt
        ? new Date(currentAdmin.createdAt).toLocaleDateString("vi-VN", { year: "numeric", month: "long", day: "numeric" })
        : "Không rõ";

    return (
        <section style={{ fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif' }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px", color: COLORS.navy }}>Thông tin cá nhân</h1>

            <Card style={{ maxWidth: 600, overflow: "hidden" }}>
                {/* Banner trang trí phía trên Profile */}
                <div style={{
                    height: 100,
                    background: "linear-gradient(135deg, #0b1437, #2563eb)",
                    position: "relative"
                }}>
                    {/* Avatar hình tròn sử dụng chữ cái đầu của Username */}
                    <div style={{
                        position: "absolute",
                        bottom: -30,
                        left: 24,
                        width: 76,
                        height: 76,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                        border: "4px solid #fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 28,
                        fontWeight: "bold",
                        color: "#fff",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}>
                        {username.charAt(0).toUpperCase()}
                    </div>
                </div>

                {/* Chi tiết thông tin tài khoản */}
                <div style={{ padding: "46px 24px 28px" }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 4px", color: COLORS.navy }}>{username}</h2>
                    <p style={{ fontSize: 13, color: COLORS.muted, margin: "0 0 24px" }}>{role}</p>

                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {/* Tên tài khoản */}
                        <div style={{ borderBottom: `1px solid ${COLORS.line}`, paddingBottom: 12 }}>
                            <span style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 4 }}>Tên tài khoản</span>
                            <span style={{ fontSize: 14.5, color: COLORS.ink, fontWeight: 500 }}>{username}</span>
                        </div>

                        {/* Email liên hệ */}
                        <div style={{ borderBottom: `1px solid ${COLORS.line}`, paddingBottom: 12 }}>
                            <span style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 4 }}>Email liên hệ</span>
                            <span style={{ fontSize: 14.5, color: COLORS.ink, fontWeight: 500 }}>{email}</span>
                        </div>

                        {/* Quyền hạn */}
                        <div style={{ borderBottom: `1px solid ${COLORS.line}`, paddingBottom: 12 }}>
                            <span style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 4 }}>Quyền hạn quản trị</span>
                            <span style={{
                                display: "inline-block",
                                fontSize: 12,
                                fontWeight: 600,
                                padding: "4px 10px",
                                borderRadius: 6,
                                background: "#e8efff",
                                color: "#2563eb",
                                marginTop: 4
                            }}>
                                ADMIN SYSTEM
                            </span>
                        </div>

                        {/* Ngày đăng ký tài khoản */}
                        <div>
                            <span style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, textTransform: "uppercase", marginBottom: 4 }}>Ngày tham gia hệ thống</span>
                            <span style={{ fontSize: 14.5, color: COLORS.ink, fontWeight: 500 }}>{createdAt}</span>
                        </div>
                    </div>
                </div>
            </Card>
        </section>
    );
}
