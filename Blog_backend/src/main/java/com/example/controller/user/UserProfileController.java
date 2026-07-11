package com.example.controller.user;

import com.example.dto.request.UpdateProfileRequest;
import com.example.dto.response.UserResponse;
import com.example.entity.User;
import com.example.repository.UserRepo;
import com.example.service.UserService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller dành cho người dùng đang đăng nhập để quản lý và cập nhật thông tin hồ sơ cá nhân (Profile).
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/user/profile
 * Phân quyền chung: Yêu cầu đăng nhập tài khoản (Authenticated)
 */
@RestController
@RequestMapping("/api/blog/user/profile")
public class UserProfileController {

    private final UserService userService;
    private final UserRepo userRepo;

    /**
     * Khởi tạo UserProfileController với các dependency.
     *
     * @param userService dịch vụ quản lý thông tin người dùng
     * @param userRepo kho lưu trữ thông tin người dùng trong cơ sở dữ liệu
     */
    public UserProfileController(UserService userService, UserRepo userRepo) {
        this.userService = userService;
        this.userRepo = userRepo;
    }

    /**
     * Lấy thông tin chi tiết hồ sơ cá nhân của người dùng hiện tại đang đăng nhập.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/user/profile
     * Phân quyền: Đã đăng nhập (Authenticated)
     *
     * @param session phiên làm việc hiện tại chứa thông tin người dùng
     * @return ResponseEntity chứa thông tin chi tiết hồ sơ người dùng (200 OK)
     */
    @GetMapping
    public ResponseEntity<UserResponse> getProfile(HttpSession session) {
        // [Path Mapping]: GET /api/blog/user/profile
        // [Phân quyền]: Đã đăng nhập (Authenticated)
        // [Request Parameter]: Session hiện tại
        // [Response Code]: 200 OK kèm thông tin cá nhân của người dùng

        User loggedInUser = (User) session.getAttribute("loggedInUser");
        return ResponseEntity.ok(userService.findById(loggedInUser.getId()));
    }

    /**
     * Cập nhật thông tin hồ sơ cá nhân của người dùng hiện tại đang đăng nhập.
     * Phiên làm việc (Session) sẽ được cập nhật thông tin người dùng mới nhất từ DB sau khi lưu thành công.
     * <p>
     * Đường dẫn chi tiết: PUT /api/blog/user/profile
     * Phân quyền: Đã đăng nhập (Authenticated)
     *
     * @param request đối tượng chứa thông tin cập nhật hồ sơ mới, được validate tự động bằng @Valid
     * @param session phiên làm việc hiện tại để cập nhật lại thông tin tài khoản đã đăng nhập
     * @return ResponseEntity chứa thông tin người dùng mới được cập nhật (200 OK)
     */
    @PutMapping
    public ResponseEntity<UserResponse> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request,
            HttpSession session) {
        // [Path Mapping]: PUT /api/blog/user/profile
        // [Phân quyền]: Đã đăng nhập (Authenticated)
        // [Request Parameter]: Request Body chứa UpdateProfileRequest, HttpSession hiện tại
        // [Response Code]: 200 OK kèm thông tin cá nhân đã cập nhật thành công

        User loggedInUser = (User) session.getAttribute("loggedInUser");
        UserResponse updated = userService.updateProfile(loggedInUser.getId(), request);

        // Nạp lại thông tin mới nhất từ cơ sở dữ liệu và lưu đè vào Session hiện tại để đồng bộ dữ liệu phiên
        User updatedUser = userRepo.findById(loggedInUser.getId()).orElseThrow();
        session.setAttribute("loggedInUser", updatedUser);

        return ResponseEntity.ok(updated);
    }
}

