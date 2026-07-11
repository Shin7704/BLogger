package com.example.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu đăng nhập tài khoản (LoginRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin xác thực từ Client khi gửi yêu cầu đăng nhập hệ thống.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequest {

    /**
     * Tên đăng nhập của người dùng.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}).
     * </p>
     */
    @NotBlank(message = "Tên đăng nhập không được để trống")
    private String username;

    /**
     * Mật khẩu đăng nhập.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}).
     * </p>
     */
    @NotBlank(message = "Mật khẩu không được để trống")
    private String password;
}
