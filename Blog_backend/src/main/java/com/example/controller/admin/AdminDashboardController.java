package com.example.controller.admin;

import com.example.dto.response.DashboardResponse;
import com.example.service.CategoryService;
import com.example.service.CommentService;
import com.example.service.PostService;
import com.example.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST Controller cung cấp các thông tin số liệu thống kê tổng hợp (Dashboard) dành riêng cho quản trị viên (Admin).
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin")
public class AdminDashboardController {

    private final PostService postService;
    private final CategoryService categoryService;
    private final CommentService commentService;
    private final UserService userService;

    /**
     * Khởi tạo AdminDashboardController với các service dependency để thu thập số liệu thống kê.
     *
     * @param postService dịch vụ quản lý bài viết
     * @param categoryService dịch vụ quản lý danh mục
     * @param commentService dịch vụ quản lý bình luận
     * @param userService dịch vụ quản lý người dùng
     */
    public AdminDashboardController(PostService postService,
            CategoryService categoryService,
            CommentService commentService,
            UserService userService) {
        this.postService = postService;
        this.categoryService = categoryService;
        this.commentService = commentService;
        this.userService = userService;
    }

    /**
     * Lấy các số liệu thống kê tổng hợp của hệ thống blog.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/dashboard
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa đối tượng DashboardResponse gồm các trường số liệu thống kê (200 OK)
     */
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> dashboard() {
        // [Path Mapping]: GET /api/blog/admin/dashboard
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm thông tin số liệu thống kê (tổng số bài viết, bài nháp, danh mục, bình luận, người dùng)

        DashboardResponse stats = new DashboardResponse();
        stats.setTotalPosts(postService.countAll()); // Lấy tổng số lượng tất cả bài viết
        stats.setPublishedPosts(postService.countPublished()); // Lấy tổng số lượng bài viết đã xuất bản
        stats.setDraftPosts(postService.countDraft()); // Lấy tổng số lượng bài viết nháp
        stats.setTotalCategories(categoryService.countAll()); // Lấy tổng số lượng danh mục
        stats.setTotalComments(commentService.countAll()); // Lấy tổng số lượng bình luận
        stats.setTotalUsers(userService.countAll()); // Lấy tổng số lượng người dùng

        return ResponseEntity.ok(stats);
    }
}

