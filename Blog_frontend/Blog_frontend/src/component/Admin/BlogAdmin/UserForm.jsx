import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Btn } from "./SharedUIAdmin";

/**
 * Component UserFormModal - Hộp thoại (Modal) nhập biểu mẫu thêm mới hoặc chỉnh sửa tài khoản người dùng.
 * Cho phép thiết lập họ tên, email, vai trò (Admin/User), trạng thái hoạt động và mật khẩu.
 * 
 * @param {Object} props
 * @param {string} props.mode - Chế độ: 'add' (Tạo tài khoản mới) hoặc 'edit' (Chỉnh sửa tài khoản)
 * @param {Object} props.initialData - Dữ liệu người dùng ban đầu (ở chế độ 'edit')
 * @param {Function} props.onClose - Hàm đóng hộp thoại
 * @param {Function} props.onSave - Hàm gửi dữ liệu lên Backend để lưu trữ
 */
export default function UserFormModal({ mode, initialData, onClose, onSave }) {
    // State lưu dữ liệu form nhập
    const [form, setForm] = useState(
        initialData || { name: "", email: "", role: "User", status: "Hoạt động" }
    );
    // State lưu trữ lỗi validation
    const [errors, setErrors] = useState({});
    
    // Tiêu đề modal hiển thị động
    const title = mode === "add" ? "Thêm người dùng" : "Sửa người dùng";

    /** Cập nhật giá trị một trường dữ liệu trong form state */
    function set(field, value) {
        setForm((f) => ({ ...f, [field]: value }));
    }

    /** Validation dữ liệu nhập: kiểm tra họ tên trống, định dạng email */
    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = "Vui lòng nhập họ và tên";
        if (!form.email.trim()) e.email = "Vui lòng nhập email";
        else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email không hợp lệ";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    /** Xử lý khi nhấn nút Lưu hoặc Gửi form */
    function handleSubmit() {
        if (!validate()) return;
        onSave(form);
    }

    return (
        // Khung nền phủ xám mờ toàn màn hình
        <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(15,20,40,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
            {/* Vùng nội dung Modal chính */}
            <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, width: 440, maxWidth: "100%", boxShadow: "0 20px 50px rgba(10,15,40,0.25)", overflow: "hidden" }}>
                
                {/* Modal Header */}
                <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.line}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{title}</h2>
                    <button onClick={onClose} style={{ border: "none", background: "none", fontSize: 18, cursor: "pointer", color: COLORS.muted }}>✕</button>
                </div>
                
                {/* Modal Body */}
                <div style={{ padding: 20 }}>
                    {/* Trường Họ và Tên */}
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Họ và tên</label>
                        <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nhập họ và tên..." style={{ width: "100%", border: `1px solid ${errors.name ? COLORS.red : COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }} />
                        {errors.name && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>{errors.name}</div>}
                    </div>
                    
                    {/* Trường Email */}
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email</label>
                        <input value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="email@example.com" style={{ width: "100%", border: `1px solid ${errors.email ? COLORS.red : COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }} />
                        {errors.email && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>{errors.email}</div>}
                    </div>
                    
                    {/* Khối chọn Vai trò & Trạng thái */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 6 }}>
                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Vai trò</label>
                            <select value={form.role} onChange={(e) => set("role", e.target.value)} style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }}>
                                <option value="User">User</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Trạng thái</label>
                            <select value={form.status} onChange={(e) => set("status", e.target.value)} style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff" }}>
                                <option value="Hoạt động">Hoạt động</option>
                                <option value="Bị khóa">Bị khóa</option>
                            </select>
                        </div>
                    </div>
                    
                    {/* Trường nhập Mật khẩu */}
                    <div style={{ marginTop: 14 }}>
                        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                            {mode === "add" ? "Mật khẩu tạm thời" : "Mật khẩu mới (để trống nếu không đổi)"}
                        </label>
                        <input type="password" value={form.password || ""} onChange={(e) => set("password", e.target.value)} placeholder={mode === "add" ? "Để trống để hệ thống tự tạo" : "Nhập mật khẩu mới..."} style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px", fontSize: 13.5, background: "#fff", boxSizing: "border-box" }} />
                    </div>
                </div>
                
                {/* Modal Footer */}
                <div style={{ padding: "14px 20px", borderTop: `1px solid ${COLORS.line}`, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <Btn variant="outline" onClick={onClose}>Hủy</Btn>
                    <Btn variant="primary" onClick={handleSubmit}>{mode === "add" ? "Thêm người dùng" : "Lưu thay đổi"}</Btn>
                </div>
            </div>
        </div>
    );
}