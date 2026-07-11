package com.example.service.impl;

import com.example.dto.request.CommentRequest;
import com.example.dto.response.CommentResponse;
import com.example.entity.Comment;
import com.example.mapper.CommentMapper;
import com.example.repository.CommentRepo;
import com.example.service.CommentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Lớp triển khai các dịch vụ liên quan đến bình luận (CommentServiceImpl).
 * Xử lý các tác vụ thêm bình luận (liên kết với user session), xóa bình luận,
 * tìm kiếm bình luận theo bài viết và thống kê số lượng.
 */
@Service
public class CommentServiceImpl implements CommentService {

    private final CommentRepo commentRepo;

    /**
     * Khởi tạo Service với Repository được tự động inject bởi Spring.
     *
     * @param commentRepo Repository thao tác cơ sở dữ liệu của Comment
     */
    public CommentServiceImpl(CommentRepo commentRepo) {
        this.commentRepo = commentRepo;
    }

    /**
     * Lấy toàn bộ danh sách bình luận trên hệ thống, sắp xếp theo thứ tự mới nhất trước.
     * Phương thức được tối ưu hóa chỉ đọc (readOnly = true) để tăng hiệu năng.
     *
     * @return Danh sách DTO chứa thông tin bình luận
     */
    @Override
    @Transactional(readOnly = true)
    public List<CommentResponse> findAll() {
        // Truy vấn danh sách bình luận từ DB và sắp xếp giảm dần theo thời gian tạo
        return commentRepo.findAllByOrderByCreatedAtDesc()
                .stream()
                // Ánh xạ từng thực thể Comment sang CommentResponse DTO
                .map(CommentMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Xóa bình luận khỏi hệ thống dựa trên ID.
     *
     * @param id Mã định danh của bình luận cần xóa
     */
    @Override
    public void deleteById(Long id) {
        // Thực hiện hành động xóa bản ghi trong bảng Comment theo ID
        commentRepo.deleteById(id);
    }

    /**
     * Đếm tổng số bình luận hiện có trên hệ thống.
     *
     * @return Tổng số lượng bình luận
     */
    @Override
    public long countAll() {
        // Gọi database để đếm số dòng dữ liệu
        return commentRepo.count();
    }

    /**
     * Tạo một bình luận mới.
     * Gắn ID của người dùng đăng nhập vào thông tin thực thể bình luận.
     *
     * @param request DTO chứa nội dung bình luận và ID bài viết
     * @param userId  ID người dùng tạo bình luận (lấy từ session bảo mật)
     * @return DTO chứa thông tin bình luận đã được lưu thành công
     */
    @Override
    public CommentResponse create(CommentRequest request, Long userId) {
        // Chuyển đổi thông tin yêu cầu và ID người dùng thành thực thể Comment
        Comment comment = CommentMapper.toEntity(request, userId);
        // Lưu trữ bình luận mới xuống cơ sở dữ liệu
        Comment saved = commentRepo.save(comment);
        // Chuyển đổi thực thể đã lưu thành DTO Response để trả về
        return CommentMapper.toResponse(saved);
    }

    /**
     * Tìm danh sách bình luận thuộc về một bài viết cụ thể.
     * Phương thức được tối ưu hóa chỉ đọc (readOnly = true).
     *
     * @param postId ID của bài viết
     * @return Danh sách bình luận dưới dạng DTO
     */
    @Override
    @Transactional(readOnly = true)
    public List<CommentResponse> findByPostId(Long postId) {
        // Lấy danh sách bình luận liên kết với bài viết có mã postId
        return commentRepo.findByPostId(postId)
                .stream()
                // Chuyển đổi danh sách thực thể sang danh sách DTO
                .map(CommentMapper::toResponse)
                .collect(Collectors.toList());
    }
}
