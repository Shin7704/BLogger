package com.example.controller.admin;

import com.example.dto.request.CategoryRequest;
import com.example.dto.response.CategoryResponse;
import com.example.service.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller dành cho quản trị viên (Admin) để thực hiện các thao tác CRUD (Thêm, Đọc, Sửa, Xóa) trên danh mục bài viết (Category).
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin/categories
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin/categories")
public class AdminCategoryController {

    private final CategoryService categoryService;

    /**
     * Khởi tạo AdminCategoryController với dependency được Spring tự động nạp.
     *
     * @param categoryService dịch vụ xử lý nghiệp vụ danh mục bài viết
     */
    public AdminCategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    /**
     * Lấy danh sách tất cả các danh mục bài viết hiện có trong hệ thống.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/categories
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa danh sách tất cả các danh mục bài viết (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<CategoryResponse>> list() {
        // [Path Mapping]: GET /api/blog/admin/categories
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm danh sách các danh mục bài viết
        return ResponseEntity.ok(categoryService.findAll());
    }

    /**
     * Lấy thông tin chi tiết một danh mục cụ thể theo ID.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/categories/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của danh mục cần lấy thông tin
     * @return ResponseEntity chứa thông tin chi tiết của danh mục (200 OK)
     */
    @GetMapping("/{id}")
    public ResponseEntity<CategoryResponse> getById(@PathVariable Long id) {
        // [Path Mapping]: GET /api/blog/admin/categories/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} đại diện cho ID của danh mục
        // [Response Code]: 200 OK kèm thông tin chi tiết danh mục
        return ResponseEntity.ok(categoryService.findById(id));
    }

    /**
     * Tạo mới một danh mục bài viết.
     * <p>
     * Đường dẫn chi tiết: POST /api/blog/admin/categories
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param request đối tượng chứa dữ liệu danh mục cần tạo mới, được validate tự động bằng @Valid
     * @return ResponseEntity chứa thông tin danh mục vừa tạo thành công (201 Created)
     */
    @PostMapping
    public ResponseEntity<CategoryResponse> create(@Valid @RequestBody CategoryRequest request) {
        // [Path Mapping]: POST /api/blog/admin/categories
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Request Body chứa CategoryRequest (tên danh mục, slug, mô tả, v.v.)
        // [Response Code]: 201 Created kèm thông tin danh mục mới tạo thành công
        CategoryResponse created = categoryService.create(request);
        return ResponseEntity.status(201).body(created);
    }

    /**
     * Cập nhật thông tin danh mục bài viết hiện có theo ID.
     * <p>
     * Đường dẫn chi tiết: PUT /api/blog/admin/categories/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của danh mục cần cập nhật
     * @param request đối tượng chứa thông tin cập nhật của danh mục, được validate tự động bằng @Valid
     * @return ResponseEntity chứa thông tin danh mục sau khi được cập nhật thành công (200 OK)
     */
    @PutMapping("/{id}")
    public ResponseEntity<CategoryResponse> update(@PathVariable Long id,
            @Valid @RequestBody CategoryRequest request) {
        // [Path Mapping]: PUT /api/blog/admin/categories/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} và Request Body chứa CategoryRequest mới
        // [Response Code]: 200 OK kèm thông tin danh mục đã cập nhật
        return ResponseEntity.ok(categoryService.update(id, request));
    }

    /**
     * Xóa một danh mục bài viết theo ID.
     * <p>
     * Đường dẫn chi tiết: DELETE /api/blog/admin/categories/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của danh mục cần xóa
     * @return ResponseEntity chứa thông báo kết quả xóa danh mục thành công (200 OK)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        // [Path Mapping]: DELETE /api/blog/admin/categories/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID của danh mục muốn xóa
        // [Response Code]: 200 OK kèm thông báo thành công
        categoryService.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Xóa danh mục thành công"));
    }
}

