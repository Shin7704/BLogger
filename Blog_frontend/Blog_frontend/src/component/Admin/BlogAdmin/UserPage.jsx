import React, { useState } from "react";
import { COLORS } from "./constantsAdmin";
import { Card, PageNote, SearchInput, Btn, Th, Td, roleBadge, statusBadge, IconBtn } from "./SharedUIAdmin";

/**
 * Component UserPage - Trang danh sách người dùng trong giao diện Admin.
 * Hiển thị bảng danh sách tài khoản người dùng (bao gồm id, tên đăng nhập, email, vai trò, trạng thái),
 * hỗ trợ bộ lọc tìm kiếm nhanh tại client-side và các sự kiện thêm/sửa/xóa tài khoản.
 * 
 * @param {Object} props
 * @param {Array} props.users - Danh sách người dùng được truyền từ component cha
 * @param {Function} props.openAddUser - Hàm mở modal thêm người dùng mới
 * @param {Function} props.openEditUser - Hàm mở modal sửa thông tin người dùng
 * @param {Function} props.deleteUser - Hàm xóa tài khoản người dùng theo ID
 */
export default function UserPage({ users, openAddUser, openEditUser, deleteUser }) {
    // State lưu từ khóa tìm kiếm
    const [searchVal, setSearchVal] = useState("");
    
    // Chuẩn hóa từ khóa tìm kiếm
    const keyword = searchVal.trim().toLowerCase();

    // Lọc danh sách người dùng theo các trường thông tin hiển thị
    const filtered = users.filter(u =>
        keyword === "" ||
        u.id.toString().includes(keyword) ||
        u.name.toLowerCase().includes(keyword) ||
        u.email.toLowerCase().includes(keyword) ||
        u.role.toLowerCase().includes(keyword) ||
        u.status.toLowerCase().includes(keyword) ||
        u.date.toLowerCase().includes(keyword)
    );

    return (
        <section>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}>Quản lý người dùng</h1>
            
            <Card>
                {/* Header chứa ô tìm kiếm người dùng và nút thêm mới tài khoản */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }} />
                    <div style={{ display: "flex", gap: 8 }}>
                        <SearchInput
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Tìm kiếm người dùng..."
                        />
                        <Btn variant="primary" onClick={openAddUser}>+ Thêm người dùng</Btn>
                    </div>
                </div>

                {/* Bảng danh sách người dùng */}
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                        <thead>
                            <tr>
                                <Th>ID</Th><Th>User Name</Th><Th>Email</Th><Th>Role</Th><Th>Status</Th><Th>Ngày đăng ký</Th><Th>Thao tác</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((u) => (
                                <tr key={u.id}>
                                    <Td>{u.id}</Td>
                                    <Td>{u.name}</Td>
                                    <Td>{u.email}</Td>
                                    {/* Huy hiệu màu sắc hiển thị cho vai trò và trạng thái */}
                                    <Td>{roleBadge(u.role)}</Td>
                                    <Td>{statusBadge(u.status)}</Td>
                                    <Td>{u.date}</Td>
                                    <Td>
                                        {/* Nút sửa đổi và nút xóa tài khoản */}
                                        <IconBtn kind="edit" title="Sửa" onClick={() => openEditUser(u)} />
                                        <IconBtn kind="del" title="Xóa" onClick={() => deleteUser(u.id)} />
                                    </Td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Footer thông tin số lượng kết quả */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", fontSize: 13, color: COLORS.muted }}>
                    <span>Hiển thị {filtered.length > 0 ? 1 : 0} đến {filtered.length} của {users.length} người dùng</span>
                </div>
            </Card>
        </section>
    );
}