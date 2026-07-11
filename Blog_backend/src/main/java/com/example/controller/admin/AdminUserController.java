package com.example.controller.admin;

import com.example.dto.request.UserRequest;
import com.example.dto.response.UserResponse;
import com.example.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller dành cho quản trị viên (Admin) quản lý thông tin người dùng (User) trong hệ thống bao gồm xem danh sách, xem chi tiết, tạo mới, cập nhật và xóa tài khoản.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin/users
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin/users")
public class AdminUserController {

    private final UserService userService;

    /**
     * Khởi tạo AdminUserController với dependency được Spring tự động nạp.
     *
     * @param userService dịch vụ quản lý nghiệp vụ người dùng
     */
    public AdminUserController(UserService userService) {
        this.userService = userService;
    }

    /**
     * Lấy danh sách tất cả người dùng hiện có trong hệ thống.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/users
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa danh sách người dùng (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<UserResponse>> list() {
        // [Path Mapping]: GET /api/blog/admin/users
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm danh sách người dùng
        return ResponseEntity.ok(userService.findAll());
    }

    /**
     * Lấy thông tin chi tiết của một người dùng cụ thể theo ID.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/users/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của người dùng cần lấy thông tin
     * @return ResponseEntity chứa thông tin chi tiết người dùng (200 OK)
     */
    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getById(@PathVariable Long id) {
        // [Path Mapping]: GET /api/blog/admin/users/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID của người dùng
        // [Response Code]: 200 OK kèm chi tiết người dùng
        return ResponseEntity.ok(userService.findById(id));
    }

    /**
     * Tạo mới tài khoản người dùng trong hệ thống.
     * <p>
     * Đường dẫn chi tiết: POST /api/blog/admin/users
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param request đối tượng chứa thông tin tài khoản mới cần tạo, được validate tự động bằng @Valid
     * @return ResponseEntity chứa thông tin người dùng được tạo thành công (201 Created)
     */
    @PostMapping
    public ResponseEntity<UserResponse> create(@Valid @RequestBody UserRequest request) {
        // [Path Mapping]: POST /api/blog/admin/users
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Request Body chứa UserRequest
        // [Response Code]: 201 Created kèm thông tin người dùng vừa tạo
        UserResponse created = userService.create(request);
        return ResponseEntity.status(201).body(created);
    }

    /**
     * Cập nhật thông tin của người dùng hiện có theo ID.
     * <p>
     * Đường dẫn chi tiết: PUT /api/blog/admin/users/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của người dùng cần cập nhật
     * @param request đối tượng chứa thông tin cập nhật mới, được validate tự động bằng @Valid
     * @return ResponseEntity chứa thông tin người dùng sau khi cập nhật thành công (200 OK)
     */
    @PutMapping("/{id}")
    public ResponseEntity<UserResponse> update(@PathVariable Long id,
            @Valid @RequestBody UserRequest request) {
        // [Path Mapping]: PUT /api/blog/admin/users/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} và Request Body chứa UserRequest cập nhật
        // [Response Code]: 200 OK kèm thông tin cập nhật mới
        return ResponseEntity.ok(userService.update(id, request));
    }

    /**
     * Xóa tài khoản người dùng ra khỏi hệ thống dựa theo ID.
     * <p>
     * Đường dẫn chi tiết: DELETE /api/blog/admin/users/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của người dùng cần xóa
     * @return ResponseEntity chứa thông báo kết quả xóa người dùng thành công (200 OK)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        // [Path Mapping]: DELETE /api/blog/admin/users/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID của người dùng cần xóa
        // [Response Code]: 200 OK kèm thông báo thành công
        userService.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Xóa người dùng thành công"));
    }
}

