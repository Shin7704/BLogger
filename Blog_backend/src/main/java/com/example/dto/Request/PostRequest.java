package com.example.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu tạo mới hoặc cập nhật bài viết (PostRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin bài viết từ phía Client.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PostRequest {

    /**
     * Tiêu đề của bài viết.
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}) và có độ dài tối đa 200 ký tự ({@code @Size}).
     * </p>
     */
    @NotBlank(message = "Tiêu đề không được để trống")
    @Size(max = 200, message = "Tiêu đề tối đa 200 ký tự")
    private String title;

    /**
     * Đường dẫn thân thiện (Slug) của bài viết dùng trong URL (ví dụ: "bai-viet-dau-tien").
     * <p>
     * Nếu không truyền (để trống), Server sẽ tự động sinh tự động dựa trên tiêu đề bài viết.
     * Ràng buộc: Có độ dài tối đa là 220 ký tự ({@code @Size}).
     * </p>
     */
    @Size(max = 220, message = "Slug tối đa 220 ký tự")
    private String slug;

    /**
     * Nội dung chi tiết của bài viết (dưới dạng văn bản thuần, HTML hoặc Markdown từ trình soạn thảo).
     * <p>
     * Ràng buộc: Không được để trống ({@code @NotBlank}).
     * </p>
     */
    @NotBlank(message = "Nội dung không được để trống")
    private String content;

    /**
     * Trạng thái đăng bài viết.
     * <p>
     * Nhận giá trị {@code true} nếu đăng công khai, hoặc {@code false} nếu lưu dưới dạng bản nháp (draft). 
     * Giá trị mặc định là {@code false}.
     * </p>
     */
    private boolean published = false;

    /**
     * ID của danh mục mà bài viết trực thuộc.
     * <p>
     * Ràng buộc: Không được phép rỗng ({@code @NotNull}). Server sẽ tìm kiếm thực thể Category tương ứng theo ID này.
     * </p>
     */
    @NotNull(message = "Phải chọn danh mục")
    private Long categoryId;
}
