package com.example.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu cập nhật thông tin cá nhân (UpdateProfileRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin chỉnh sửa hồ sơ (profile) của người dùng hiện tại từ Client gửi lên.
 * </p>
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UpdateProfileRequest {

    /**
     * Tên hiển thị người dùng (Username) mới.
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}) và có độ dài từ 3 đến 50 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Username không được để trống")
    @Size(min = 3, max = 50, message = "Username phải từ 3-50 ký tự")
    private String username;

    /**
     * Địa chỉ Email mới của người dùng.
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}) và phải tuân thủ đúng định dạng Email ({@code @Email}).
     * </p>
     */
    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không đúng định dạng")
    private String email;

    /**
     * Mật khẩu mới của người dùng.
     * <p>
     * Ràng buộc không bắt buộc. Nếu để trống hoặc null, hệ thống sẽ tự động giữ lại mật khẩu cũ đã có của người dùng.
     * </p>
     */
    private String password;
}
