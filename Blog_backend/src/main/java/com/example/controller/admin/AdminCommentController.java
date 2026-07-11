package com.example.controller.admin;

import com.example.dto.response.CommentResponse;
import com.example.service.CommentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller dành cho quản trị viên (Admin) quản lý các bình luận (Comment) của người dùng trên hệ thống blog.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin/comments
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin/comments")
public class AdminCommentController {

    private final CommentService commentService;

    /**
     * Khởi tạo AdminCommentController với dependency được Spring tự động nạp.
     *
     * @param commentService dịch vụ xử lý các nghiệp vụ liên quan đến bình luận
     */
    public AdminCommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    /**
     * Lấy danh sách toàn bộ các bình luận trên hệ thống.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/comments
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa danh sách tất cả các bình luận (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<CommentResponse>> list() {
        // [Path Mapping]: GET /api/blog/admin/comments
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm danh sách toàn bộ bình luận
        return ResponseEntity.ok(commentService.findAll());
    }

    /**
     * Xóa một bình luận bất kỳ trên hệ thống dựa theo ID bình luận.
     * <p>
     * Đường dẫn chi tiết: DELETE /api/blog/admin/comments/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của bình luận cần xóa
     * @return ResponseEntity chứa thông báo kết quả xóa bình luận thành công (200 OK)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        // [Path Mapping]: DELETE /api/blog/admin/comments/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID của bình luận cần xóa
        // [Response Code]: 200 OK kèm thông báo thành công
        commentService.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Xóa bình luận thành công"));
    }
}

