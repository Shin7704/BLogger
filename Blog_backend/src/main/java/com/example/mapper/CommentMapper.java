package com.example.mapper;

import com.example.dto.request.CommentRequest;
import com.example.dto.response.CommentResponse;
import com.example.entity.Comment;
import com.example.entity.Post;
import com.example.entity.User;

/**
 * Lớp ánh xạ (Mapper) để chuyển đổi giữa thực thể Comment và các đối tượng DTO (Request/Response).
 * Giúp làm phẳng (flatten) các quan hệ phức tạp như User và Post sang dạng ID và tên để truyền đi.
 */
public class CommentMapper {

    /**
     * Khởi tạo private để ngăn việc tạo thực thể của lớp tiện ích (Utility Class).
     */
    private CommentMapper() {
    }

    /**
     * Chuyển đổi từ thực thể Comment sang đối tượng CommentResponse.
     * Làm phẳng (flatten) đối tượng quan hệ User và Post để lấy ID và tên hiển thị tương ứng.
     *
     * @param comment thực thể bình luận cần chuyển đổi
     * @return đối tượng CommentResponse chứa thông tin phản hồi cho Client, hoặc null nếu đầu vào là null
     */
    public static CommentResponse toResponse(Comment comment) {
        if (comment == null) return null;

        CommentResponse response = new CommentResponse();
        response.setId(comment.getId());
        response.setContent(comment.getContent());
        response.setCreatedAt(comment.getCreatedAt());

        // --- Làm phẳng thông tin User (người viết bình luận) ---
        if (comment.getUser() != null) {
            response.setUserId(comment.getUser().getId());
            response.setUsername(comment.getUser().getUsername());
        }

        // --- Làm phẳng thông tin Post (bài viết được bình luận) ---
        if (comment.getPost() != null) {
            response.setPostId(comment.getPost().getId());
            response.setPostTitle(comment.getPost().getTitle());
        }
        return response;
    }

    /**
     * Chuyển đổi từ CommentRequest sang thực thể Comment kết hợp thông tin người dùng gửi bình luận.
     * Sử dụng thực thể Proxy (chỉ thiết lập ID) cho User và Post để JPA tự động ánh xạ khóa ngoại khi lưu.
     *
     * @param request yêu cầu chứa dữ liệu bình luận từ Client
     * @param userId mã định danh của người dùng thực hiện bình luận (lấy từ phiên làm việc bảo mật)
     * @return thực thể Comment đã thiết lập các mối liên kết proxy
     */
    public static Comment toEntity(CommentRequest request, Long userId) {
        Comment comment = new Comment();
        comment.setContent(request.getContent());

        // Thiết lập proxy cho User (chỉ gán ID để JPA tự động map khóa ngoại)
        User user = new User();
        user.setId(userId);
        comment.setUser(user);

        // Thiết lập proxy cho Post (chỉ gán ID để JPA tự động map khóa ngoại)
        Post post = new Post();
        post.setId(request.getPostId());
        comment.setPost(post);

        return comment;
    }
}
