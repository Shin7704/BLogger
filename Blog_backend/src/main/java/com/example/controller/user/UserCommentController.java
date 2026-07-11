package com.example.controller.user;

import com.example.dto.request.CommentRequest;
import com.example.dto.response.CommentResponse;
import com.example.entity.User;
import com.example.service.CommentService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller dành cho người dùng thông thường (User) để thực hiện các thao tác viết bình luận trên bài viết của blog.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/user/comments
 * Phân quyền chung: Yêu cầu đăng nhập tài khoản người dùng hoặc quản trị viên (Authenticated)
 */
@RestController
@RequestMapping("/api/blog/user/comments")
public class UserCommentController {

    private final CommentService commentService;

    /**
     * Khởi tạo UserCommentController với dependency được Spring tự động nạp.
     *
     * @param commentService dịch vụ quản lý nghiệp vụ bình luận
     */
    public UserCommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    /**
     * Tạo một bình luận mới cho bài viết.
     * Thông tin ID người dùng bình luận được lấy trực tiếp từ Session để đảm bảo an toàn bảo mật.
     * <p>
     * Đường dẫn chi tiết: POST /api/blog/user/comments
     * Phân quyền: Đã đăng nhập (Authenticated)
     *
     * @param request đối tượng chứa thông tin bình luận mới (nội dung, ID bài viết), được validate tự động bằng @Valid
     * @param session phiên làm việc hiện tại chứa thông tin người dùng đang đăng nhập
     * @return ResponseEntity chứa thông tin bình luận vừa tạo thành công (201 Created)
     */
    @PostMapping
    public ResponseEntity<CommentResponse> create(
            @Valid @RequestBody CommentRequest request,
            HttpSession session) {
        // [Path Mapping]: POST /api/blog/user/comments
        // [Phân quyền]: Người dùng đã đăng nhập (Authenticated)
        // [Request Parameter]: Request Body chứa CommentRequest, HttpSession hiện tại
        // [Response Code]: 201 Created kèm thông tin bình luận vừa tạo

        // Lấy thông tin tài khoản người dùng đang đăng nhập từ Session
        User loggedInUser = (User) session.getAttribute("loggedInUser");

        // Sử dụng userId lấy trực tiếp từ session thay vì tin cậy dữ liệu truyền từ client
        CommentResponse created = commentService.create(request, loggedInUser.getId());
        return ResponseEntity.status(201).body(created);
    }
}

