package com.example.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Thực thể đại diện cho Người dùng (User).
 * Quản lý thông tin tài khoản người dùng và vai trò của họ trong hệ thống.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    /**
     * Mã định danh duy nhất của người dùng (Khóa chính, tự động tăng).
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Thời gian đăng ký/tạo tài khoản. Không cho phép cập nhật sau khi đã lưu.
     */
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /**
     * Tên đăng nhập của người dùng (không được trùng lặp, tối đa 50 ký tự).
     */
    @Column(nullable = false, unique = true, length = 50)
    private String username;

    /**
     * Mật khẩu đã được mã hóa của người dùng.
     */
    @Column(nullable = false)
    private String password;

    /**
     * Địa chỉ Email của người dùng (không được trùng lặp, tối đa 100 ký tự).
     */
    @Column(nullable = false, unique = true, length = 100)
    private String email;

    /**
     * Vai trò quản trị viên: true = ADMIN (có toàn quyền), false = USER thường.
     */
    @Column(nullable = false)
    private boolean admin = false;

    /**
     * Phương thức tự động thiết lập thời gian tạo trước khi thực thể được lưu vào cơ sở dữ liệu.
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}