package com.example.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu đăng ký tài khoản mới (RegisterRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin đăng ký tài khoản từ Client.
 * Chứa các ràng buộc dữ liệu cơ bản để kiểm tra trước khi tạo mới tài khoản người dùng trong cơ sở dữ liệu.
 * </p>
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {

    /**
     * Tên đăng ký người dùng (Username).
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và có độ dài từ 3 đến 50 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "User không được để trống ")
    @Size(min = 3, max = 50, message = "Username phải từ 3-50 ký tự")
    private String username;

    /**
     * Mật khẩu của tài khoản (Password).
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và có độ dài tối thiểu là 6 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Password không được để trống ")
    @Size(min = 6, message = "Password phải từ 6 ký tự trở lên ")
    private String password;

    /**
     * Nhập lại mật khẩu để xác nhận (Confirm Password).
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}). Sẽ được so khớp với mật khẩu ở tầng Service.
     * </p>
     */
    @NotBlank(message = " Xác nhận mật khẩu không dược để trống  ")
    private String comfirmPassword;

    /**
     * Địa chỉ Email đăng ký.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và phải tuân thủ đúng định dạng Email ({@code @Email}).
     * </p>
     */
    @NotBlank(message = "Email không được để trống  ")
    @Email(message = "Email không đúng định dạng")
    private String email;
}
