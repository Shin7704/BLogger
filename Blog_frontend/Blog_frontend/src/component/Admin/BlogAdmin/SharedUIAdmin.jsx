import React from "react";
import { COLORS } from "./constantsAdmin";

/**
 * Định nghĩa hàm helper sinh thuộc tính style cho nhãn (Badge).
 * Thường dùng làm nhãn trạng thái hoặc phân quyền.
 * 
 * @param {string} bg - Màu nền của badge (mã hex)
 * @param {string} fg - Màu chữ của badge (mã hex)
 */
export const badgeStyle = (bg, fg) => ({
    fontSize: 12,
    fontWeight: 600,
    padding: "4px 10px",
    borderRadius: 999,
    display: "inline-block",
    background: bg,
    color: fg,
});

/**
 * Component hiển thị Huy hiệu Trạng thái (Status Badge) tùy biến theo màu sắc của trạng thái đầu vào.
 * Hỗ trợ các trạng thái: Đã xuất bản, Bản nháp, Hoạt động, Bị khóa, Đã duyệt, Chờ duyệt.
 */
export function statusBadge(status) {
    const map = {
        "Đã xuất bản": badgeStyle(COLORS.greenLight, COLORS.green),
        "Bản nháp": badgeStyle(COLORS.amberLight, COLORS.amber),
        "Hoạt động": badgeStyle(COLORS.greenLight, COLORS.green),
        "Bị khóa": badgeStyle(COLORS.redLight, COLORS.red),
        "Đã duyệt": badgeStyle(COLORS.greenLight, COLORS.green),
        "Chờ duyệt": badgeStyle(COLORS.amberLight, COLORS.amber),
    };
    return <span style={map[status] || badgeStyle("#eef0f4", "#555")}>{status}</span>;
}

/**
 * Component hiển thị Huy hiệu vai trò (Role Badge) người dùng (Admin màu xanh dương, User màu xám thường).
 */
export function roleBadge(role) {
    return role === "Admin" ? (
        <span style={badgeStyle(COLORS.blueLight, COLORS.blue)}>Admin</span>
    ) : (
        <span style={badgeStyle("#eef0f4", "#555")}>User</span>
    );
}

/**
 * Component nút biểu tượng (Icon Button) hỗ trợ 2 loại thao tác nhanh: Sửa (edit) và Xóa (del).
 */
export function IconBtn({ kind, onClick, title }) {
    const isEdit = kind === "edit";
    return (
        <button
            onClick={onClick}
            title={title}
            style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${isEdit ? "#cfe0fd" : "#f6cfcf"}`,
                background: "#fff",
                cursor: "pointer",
                marginRight: 4,
                color: isEdit ? COLORS.blue : COLORS.red,
            }}
        >
            {/* Sử dụng ký tự unicode thay cho icon svg để gọn nhẹ */}
            {isEdit ? "✎" : "🗑"}
        </button>
    );
}

/**
 * Component Nút nhấn (Button) dùng chung với 3 kiểu biến thể: primary, outline, dangerOutline.
 */
export function Btn({ children, variant = "outline", ...props }) {
    const base = {
        padding: "9px 16px",
        borderRadius: 9,
        fontSize: 13.5,
        fontWeight: 600,
        cursor: "pointer",
        border: "1px solid transparent",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
    };
    const variants = {
        primary: { background: COLORS.blue, color: "#fff" },
        outline: { background: "#fff", borderColor: COLORS.line, color: COLORS.ink },
        dangerOutline: { background: "#fff", borderColor: "#f2c6c6", color: COLORS.red },
    };
    return (
        <button style={{ ...base, ...variants[variant] }} {...props}>
            {children}
        </button>
    );
}

/**
 * Component Hộp chứa thông tin (Card) với viền bo tròn nhẹ, đổ bóng và nền trắng đặc trưng của Admin UI.
 */
export function Card({ children, style, ...props }) {
    return (
        <div
            style={{
                background: "#fff",
                borderRadius: 14,
                border: `1px solid ${COLORS.line}`,
                boxShadow: "0 1px 2px rgba(16,24,40,.03)",
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
}

/**
 * Component Banner thông báo / Ghi chú trang (Page Note) màu vàng nhạt.
 */
export function PageNote({ children }) {
    return (
        <div
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#fff7d6",
                border: "1px dashed #e0c14b",
                color: "#7a5b00",
                fontSize: 12.5,
                padding: "6px 12px",
                borderRadius: 8,
                marginBottom: 16,
            }}
        >
            {children}
        </div>
    );
}

/**
 * Component Ô tìm kiếm (Search Input) có sẵn icon kính lúp SVG được gán trực tiếp làm background-image.
 */
export function SearchInput(props) {
    return (
        <input
            {...props}
            style={{
                border: `1px solid ${COLORS.line}`,
                borderRadius: 9,
                padding: "8px 14px 8px 34px",
                fontSize: 13.5,
                width: 230,
                background:
                    "#fff url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%2214%22 fill=%22%236b7280%22 viewBox=%220 0 16 16%22><path d=%22M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z%22/></svg>') no-repeat 12px center",
                ...props.style,
            }}
        />
    );
}

/**
 * Component Tiêu đề cột của bảng (Table Header cell - <th>).
 * Định vị sticky trên đầu để khi cuộn dọc bảng dài tiêu đề vẫn cố định.
 */
export function Th({ children }) {
    return (
        <th
            style={{
                textAlign: "left",
                color: COLORS.muted,
                fontWeight: 600,
                fontSize: 12.5,
                textTransform: "uppercase",
                letterSpacing: ".02em",
                padding: "12px 20px",
                borderBottom: `1px solid ${COLORS.line}`,
                background: "#fafbfd",
                position: "sticky",
                top: 0,
                zIndex: 10,
            }}
        >
            {children}
        </th>
    );
}

/**
 * Component Ô dữ liệu của bảng (Table Data cell - <td>).
 */
export function Td({ children, style }) {
    return (
        <td style={{ padding: "12px 20px", borderBottom: `1px solid ${COLORS.line}`, verticalAlign: "middle", ...style }}>
            {children}
        </td>
    );
}