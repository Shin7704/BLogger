package com.example.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu dữ liệu khi Admin tạo mới hoặc cập nhật thông tin người dùng (UserRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin chỉnh sửa hoặc khởi tạo tài khoản người dùng từ màn hình quản trị của Admin.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserRequest {

    /**
     * Tên tài khoản người dùng (Username).
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và có độ dài từ 3 đến 50 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Username không được để trống")
    @Size(min = 3, max = 50, message = "Username phải từ 3-50 ký tự")
    private String username;

    /**
     * Mật khẩu của người dùng.
     * <p>
     * Ràng buộc không bắt buộc trên DTO do mật khẩu có thể để trống khi cập nhật (hệ thống sẽ tự động giữ mật khẩu cũ).
     * Tuy nhiên khi tạo mới tài khoản, trường này bắt buộc phải điền đầy đủ ở mức nghiệp vụ.
     * </p>
     */
    private String password;

    /**
     * Địa chỉ Email của người dùng.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và phải tuân thủ đúng định dạng Email ({@code @Email}).
     * </p>
     */
    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không đúng định dạng")
    private String email;

    /**
     * Vai trò quản trị viên của người dùng (Admin/User).
     * <p>
     * Nhận giá trị {@code true} nếu là tài khoản quản trị (ADMIN), hoặc {@code false} nếu là tài khoản người dùng thường (USER).
     * Giá trị mặc định là {@code false}.
     * </p>
     */
    private boolean admin = false;
}
