package com.example.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yêu cầu gửi bình luận mới (CommentRequest).
 * <p>
 * Lớp này làm DTO để nhận thông tin bình luận từ phía Client.
 * Lưu ý: Thông tin ID người dùng (userId) sẽ được lấy trực tiếp từ session trên Server để đảm bảo tính bảo mật,
 * tránh việc Client tự gửi ID của người dùng khác.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CommentRequest {

    /**
     * Nội dung của bình luận.
     * <p>
     * Ràng buộc: Không được phép để trống ({@code @NotBlank}).
     * </p>
     */
    @NotBlank(message = "Nội dung bình luận không được để trống")
    private String content;

    /**
     * ID của bài viết được bình luận.
     * <p>
     * Ràng buộc: Không được phép rỗng ({@code @NotNull}).
     * </p>
     */
    @NotNull(message = "Phải chọn bài viết để bình luận")
    private Long postId;

    // userId sẽ lấy từ session (không cho React gửi → bảo mật)
}
