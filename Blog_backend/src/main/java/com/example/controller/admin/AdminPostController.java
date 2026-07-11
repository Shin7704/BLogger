package com.example.controller.admin;

// DTO nhận dữ liệu từ Client khi tạo/sửa bài viết
import com.example.dto.request.PostRequest;

// DTO trả dữ liệu về Client
import com.example.dto.response.PostResponse;

// Entity User dùng để lấy thông tin người đăng nhập từ Session
import com.example.entity.User;

// Service chứa toàn bộ nghiệp vụ của Post
import com.example.service.PostService;

// Dùng để lấy Session hiện tại
import jakarta.servlet.http.HttpSession;

// Kiểm tra dữ liệu đầu vào theo Validation Annotation
import jakarta.validation.Valid;

// Trả Response HTTP
import org.springframework.http.ResponseEntity;

// Các Annotation của Spring MVC
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller dành cho quản trị viên (Admin) quản lý bài viết trên blog bao gồm thêm, sửa, xóa, tìm kiếm và xem danh sách chi tiết các bài viết.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin/posts
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin/posts")
public class AdminPostController {

    private final PostService postService;

    /**
     * Khởi tạo AdminPostController với dependency được Spring tự động nạp.
     *
     * @param postService dịch vụ quản lý nghiệp vụ bài viết
     */
    public AdminPostController(PostService postService) {
        this.postService = postService;
    }

    /**
     * Lấy toàn bộ danh sách bài viết hiện có trong hệ thống (bao gồm cả bài đã đăng và bài nháp).
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/posts
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa danh sách tất cả các bài viết (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<PostResponse>> list() {
        // [Path Mapping]: GET /api/blog/admin/posts
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm danh sách toàn bộ bài viết (published + draft)
        return ResponseEntity.ok(postService.findAll());
    }

    /**
     * Lấy thông tin chi tiết của một bài viết cụ thể theo ID.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/posts/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của bài viết cần xem thông tin
     * @return ResponseEntity chứa thông tin chi tiết bài viết (200 OK)
     */
    @GetMapping("/{id}")
    public ResponseEntity<PostResponse> getById(@PathVariable Long id) {
        // [Path Mapping]: GET /api/blog/admin/posts/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID bài viết
        // [Response Code]: 200 OK kèm thông tin chi tiết bài viết
        return ResponseEntity.ok(postService.findById(id));
    }

    /**
     * Tạo bài viết mới trong hệ thống.
     * Người viết (Tác giả) sẽ tự động lấy thông tin từ người dùng đăng nhập hiện tại trong Session.
     * <p>
     * Đường dẫn chi tiết: POST /api/blog/admin/posts
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param request đối tượng chứa thông tin bài viết mới, được validate tự động bằng @Valid
     * @param session phiên làm việc hiện tại để xác định tài khoản tác giả
     * @return ResponseEntity chứa thông tin bài viết mới vừa tạo thành công (201 Created)
     */
    @PostMapping
    public ResponseEntity<PostResponse> create(
            @Valid @RequestBody PostRequest request,
            HttpSession session) {
        // [Path Mapping]: POST /api/blog/admin/posts
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Request Body chứa PostRequest, HttpSession hiện tại
        // [Response Code]: 201 Created kèm thông tin bài viết vừa tạo

        // Lấy thông tin tài khoản Admin đang đăng nhập từ Session
        User loggedInUser = (User) session.getAttribute("loggedInUser");

        // Sử dụng userId từ session để thiết lập Author của bài viết, tránh việc client giả mạo ID tác giả
        PostResponse created = postService.create(request, loggedInUser.getId());

        return ResponseEntity.status(201).body(created);
    }

    /**
     * Cập nhật thông tin của bài viết hiện có theo ID.
     * <p>
     * Đường dẫn chi tiết: PUT /api/blog/admin/posts/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của bài viết cần sửa đổi
     * @param request đối tượng chứa thông tin bài viết mới cần cập nhật, được validate tự động bằng @Valid
     * @return ResponseEntity chứa thông tin bài viết sau khi được cập nhật thành công (200 OK)
     */
    @PutMapping("/{id}")
    public ResponseEntity<PostResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody PostRequest request) {
        // [Path Mapping]: PUT /api/blog/admin/posts/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} và Request Body chứa PostRequest mới
        // [Response Code]: 200 OK kèm thông tin bài viết đã cập nhật thành công
        return ResponseEntity.ok(postService.update(id, request));
    }

    /**
     * Xóa bài viết ra khỏi hệ thống dựa theo ID.
     * <p>
     * Đường dẫn chi tiết: DELETE /api/blog/admin/posts/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của bài viết cần xóa
     * @return ResponseEntity chứa thông báo kết quả xóa bài viết thành công (200 OK)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        // [Path Mapping]: DELETE /api/blog/admin/posts/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID bài viết cần xóa
        // [Response Code]: 200 OK kèm thông báo xóa bài viết thành công

        // Gọi Service xử lý xóa bài viết trong cơ sở dữ liệu
        postService.deleteById(id);

        return ResponseEntity.ok(
                Map.of("message", "Xóa bài viết thành công")
        );
    }
}

