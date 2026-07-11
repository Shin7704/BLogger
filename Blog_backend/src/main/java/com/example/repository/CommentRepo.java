package com.example.repository;

import com.example.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Kho lưu trữ (Repository) cho thực thể Comment.
 * Cung cấp các phương thức thao tác với bảng dữ liệu comments trong cơ sở dữ liệu.
 */
public interface CommentRepo extends JpaRepository<Comment, Long> {

    /**
     * Lấy danh sách bình luận của một bài viết cụ thể.
     *
     * @param postId mã định danh của bài viết
     * @return danh sách các bình luận thuộc bài viết đó
     */
    List<Comment> findByPostId(Long postId);

    /**
     * Đếm tổng số bình luận thuộc về một bài viết cụ thể.
     *
     * @param postId mã định danh của bài viết
     * @return số lượng bình luận của bài viết
     */
    long countByPostId(Long postId);

    /**
     * Lấy danh sách tất cả bình luận và sắp xếp theo thời gian tạo giảm dần (mới nhất trước).
     *
     * @return danh sách bình luận đã sắp xếp
     */
    List<Comment> findAllByOrderByCreatedAtDesc();
}
