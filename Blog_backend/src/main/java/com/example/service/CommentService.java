package com.example.service;

import com.example.dto.request.CommentRequest;
import com.example.dto.response.CommentResponse;

import java.util.List;

/**
 * Interface cung cấp các dịch vụ quản lý bình luận (Comment).
 * Định nghĩa các thao tác CRUD cơ bản, truy vấn theo bài viết và thống kê bình luận.
 */
public interface CommentService {

    /**
     * Lấy danh sách tất cả các bình luận trong hệ thống, sắp xếp theo thời gian tạo mới nhất trước.
     *
     * @return Danh sách chứa thông tin của các bình luận {@link CommentResponse}
     */
    List<CommentResponse> findAll();

    /**
     * Xóa một bình luận khỏi cơ sở dữ liệu dựa trên mã định danh (ID).
     *
     * @param id Mã định danh của bình luận cần xóa
     */
    void deleteById(Long id);

    /**
     * Thống kê tổng số lượng bình luận hiện có trên hệ thống.
     *
     * @return Tổng số lượng bình luận (kiểu long)
     */
    long countAll();

    /**
     * Tạo một bình luận mới cho bài viết, liên kết với tài khoản người dùng thực hiện.
     *
     * @param request Dữ liệu yêu cầu tạo bình luận {@link CommentRequest}
     * @param userId  Mã định danh của người dùng tạo bình luận (lấy từ session đăng nhập)
     * @return Thông tin bình luận sau khi tạo thành công {@link CommentResponse}
     */
    CommentResponse create(CommentRequest request, Long userId);

    /**
     * Tìm kiếm danh sách các bình luận thuộc về một bài viết cụ thể.
     *
     * @param postId Mã định danh của bài viết cần lấy bình luận
     * @return Danh sách bình luận thuộc bài viết {@link CommentResponse}
     */
    List<CommentResponse> findByPostId(Long postId);
}
