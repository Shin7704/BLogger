package com.example.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu dữ liệu khi tạo hoặc cập nhật danh mục (CategoryRequest).
 * <p>
 * Lớp này được sử dụng làm DTO (Data Transfer Object) để nhận và kiểm tra tính hợp lệ
 * của dữ liệu gửi lên từ phía Client khi thao tác với các danh mục bài viết.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CategoryRequest {

    /**
     * Tên danh mục.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}) và có độ dài tối đa là 100 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Tên danh mục không được để trống")
    @Size(max = 100, message = "Tên danh mục tối đa 100 ký tự")
    private String name;

    /**
     * Đường dẫn thân thiện (Slug) của danh mục dùng trong URL (ví dụ: "cong-nghe").
     * <p>
     * Ràng buộc: Có độ dài tối đa là 150 ký tự ({@code @Size}).
     * </p>
     */
    @Size(max = 150, message = "Slug tối đa 150 ký tự")
    private String slug;
}
