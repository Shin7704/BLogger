package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Phản hồi chi tiết bình luận (CommentResponse).
 * <p>
 * Lớp này làm DTO để chuyển thông tin bình luận từ Server về Client, bao gồm thông tin chi tiết về nội dung bình luận,
 * thông tin người dùng thực hiện bình luận và bài viết liên quan (dữ liệu dạng làm phẳng - flatten).
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CommentResponse {

    /**
     * Mã định danh (ID) duy nhất của bình luận.
     */
    private Long id;

    /**
     * Nội dung văn bản của bình luận.
     */
    private String content;

    /**
     * ID của người dùng đã viết bình luận.
     */
    private Long userId;

    /**
     * Tên hiển thị (username) của người dùng đã viết bình luận.
     */
    private String username;

    /**
     * ID của bài viết được bình luận.
     */
    private Long postId;

    /**
     * Tiêu đề của bài viết được bình luận.
     */
    private String postTitle;

    /**
     * Thời điểm bình luận được khởi tạo.
     */
    private LocalDateTime createdAt;
}
