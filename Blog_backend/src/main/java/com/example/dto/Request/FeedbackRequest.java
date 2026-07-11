package com.example.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu gửi phản hồi hoặc liên hệ (FeedbackRequest).
 * <p>
 * Lớp này làm DTO để nhận ý kiến đóng góp, phản hồi hoặc liên hệ từ khách viếng thăm hoặc người dùng hệ thống.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FeedbackRequest {

    /**
     * Họ và tên của người gửi phản hồi.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và có độ dài tối đa là 100 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Họ và tên không được để trống")
    @Size(max = 100, message = "Họ và tên tối đa 100 ký tự")
    private String name;

    /**
     * Địa chỉ Email liên hệ của người gửi.
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}), phải đúng định dạng email ({@code @Email}) và tối đa 100 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không hợp lệ")
    @Size(max = 100, message = "Email tối đa 100 ký tự")
    private String email;

    /**
     * Tiêu đề/Chủ đề của phản hồi.
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}) và tối đa 150 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Chủ đề không được để trống")
    @Size(max = 150, message = "Chủ đề tối đa 150 ký tự")
    private String subject;

    /**
     * Nội dung chi tiết của phản hồi.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}).
     * </p>
     */
    @NotBlank(message = "Nội dung không được để trống")
    private String content;
}
