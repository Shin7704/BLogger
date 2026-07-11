package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Phản hồi thông tin người dùng (UserResponse).
 * <p>
 * Lớp này làm DTO để truyền tải thông tin an toàn của người dùng về phía Client. 
 * Mật khẩu (password) đã được loại bỏ hoàn toàn khỏi đối tượng này để đảm bảo an ninh thông tin.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {

    /**
     * Mã định danh (ID) duy nhất của người dùng trong cơ sở dữ liệu.
     */
    private Long id;

    /**
     * Tên tài khoản người dùng (username).
     */
    private String username;

    /**
     * Địa chỉ Email của người dùng.
     */
    private String email;

    /**
     * Quyền quản trị viên của người dùng.
     * <p>
     * Nhận giá trị {@code true} nếu là tài khoản quản trị (ADMIN), hoặc {@code false} nếu là tài khoản người dùng thường (USER).
     * </p>
     */
    private boolean admin;

    /**
     * Thời điểm tài khoản người dùng được tạo lập trên hệ thống.
     */
    private LocalDateTime createdAt;
}
