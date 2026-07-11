package com.example.controller;

import com.example.dto.request.LoginRequest;
import com.example.dto.request.RegisterRequest;
import com.example.dto.response.UserResponse;
import com.example.entity.User;
import com.example.mapper.UserMapper;
import com.example.repository.UserRepo;
import com.example.service.UserService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * REST Controller xử lý các hoạt động xác thực tài khoản bao gồm đăng ký, đăng nhập, đăng xuất và kiểm tra thông tin người dùng hiện tại.
 * <p>
 * Đường dẫn gốc (Base Path): /api/auth
 * Phân quyền chung: Hầu hết các endpoint trong controller này không yêu cầu đăng nhập trước khi truy cập (ngoại trừ logout).
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final UserRepo userRepo;
    private final AuthenticationManager authenticationManager;

    /**
     * Khởi tạo AuthController với các dependency được inject tự động bởi Spring.
     *
     * @param userService dịch vụ quản lý nghiệp vụ người dùng
     * @param userRepo kho lưu trữ thông tin người dùng trong cơ sở dữ liệu
     * @param authenticationManager bộ quản lý xác thực của Spring Security
     */
    public AuthController(UserService userService,
                          UserRepo userRepo,
                          AuthenticationManager authenticationManager) {
        this.userService = userService;
        this.userRepo = userRepo;
        this.authenticationManager = authenticationManager;
    }

    /**
     * Đăng ký tài khoản người dùng mới.
     * <p>
     * Đường dẫn chi tiết: POST /api/auth/register
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param request đối tượng chứa thông tin đăng ký (username, password, email, v.v.), được validate tự động
     * @return ResponseEntity chứa thông tin người dùng sau khi tạo thành công (201 Created)
     */
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @Valid @RequestBody RegisterRequest request) {
        // [Path Mapping]: POST /api/auth/register
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Request Body chứa RegisterRequest (được xác thực hợp lệ bằng @Valid)
        // [Response Code]: 201 Created khi đăng ký thành công
        UserResponse created = userService.register(request);
        return ResponseEntity.status(201).body(created);
    }

    /**
     * Đăng nhập vào hệ thống và khởi tạo phiên làm việc (Session).
     * <p>
     * Đường dẫn chi tiết: POST /api/auth/login
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param loginRequest đối tượng chứa thông tin đăng nhập (username, password)
     * @param session phiên làm việc hiện tại để lưu thông tin xác thực
     * @return ResponseEntity chứa thông tin người dùng đã đăng nhập thành công (200 OK) hoặc trả về lỗi (401 Unauthorized) nếu sai thông tin
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest,
                                   HttpSession session) {
        // [Path Mapping]: POST /api/auth/login
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Request Body chứa LoginRequest, Session hiện tại
        // [Response Code]: 200 OK kèm theo thông tin người dùng, hoặc 401 Unauthorized nếu đăng nhập thất bại

        // Spring Security thực hiện xác thực username và password
        // Nếu sai mật khẩu hoặc tài khoản -> ném BadCredentialsException -> GlobalException bắt và trả về 401
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );

        // Lưu đối tượng Authentication vào SecurityContext -> Spring Security ghi nhận user đã đăng nhập thành công
        SecurityContext securityContext = SecurityContextHolder.getContext();
        securityContext.setAuthentication(authentication);

        // Đồng bộ SecurityContext vào HttpSession để duy trì trạng thái đăng nhập qua các request sau
        session.setAttribute("SPRING_SECURITY_CONTEXT", securityContext);

        // Lưu thông tin thực thể User vào session để các Controller khác có thể lấy userId trực tiếp
        User user = userRepo.findByUsername(loginRequest.getUsername())
                .orElseThrow();
        session.setAttribute("loggedInUser", user);

        // Trả về thông tin người dùng đã được ẩn mật khẩu
        return ResponseEntity.ok(UserMapper.toResponse(user));
    }

    /**
     * Đăng xuất khỏi hệ thống và hủy bỏ phiên làm việc.
     * <p>
     * Đường dẫn chi tiết: POST /api/auth/logout
     * Phân quyền: Yêu cầu đã đăng nhập (Authenticated)
     *
     * @param session phiên làm việc hiện tại cần hủy bỏ
     * @return ResponseEntity chứa thông báo đăng xuất thành công (200 OK)
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        // [Path Mapping]: POST /api/auth/logout
        // [Phân quyền]: Yêu cầu đăng nhập (Authenticated)
        // [Request Parameter]: Session hiện tại cần xóa bỏ thông tin đăng nhập
        // [Response Code]: 200 OK kèm thông báo thành công

        SecurityContextHolder.clearContext(); // Xóa sạch SecurityContext của Spring Security
        session.invalidate();                 // Hủy bỏ hoàn toàn session hiện tại
        return ResponseEntity.ok(Map.of("message", "Đăng xuất thành công"));
    }

    /**
     * Kiểm tra phiên đăng nhập hiện tại và lấy thông tin tài khoản đang kết nối.
     * <p>
     * Đường dẫn chi tiết: GET /api/auth/me
     * Phân quyền: Kiểm tra động từ Session (Nếu chưa đăng nhập sẽ trả lỗi 401)
     *
     * @param session phiên làm việc hiện tại chứa thông tin người dùng
     * @return ResponseEntity chứa thông tin người dùng nếu đã đăng nhập (200 OK), hoặc lỗi 401 Unauthorized nếu chưa đăng nhập
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpSession session) {
        // [Path Mapping]: GET /api/auth/me
        // [Phân quyền]: Động qua Session (Kiểm tra xem thuộc tính loggedInUser có tồn tại hay không)
        // [Request Parameter]: Session hiện tại
        // [Response Code]: 200 OK (nếu đã đăng nhập), 401 Unauthorized (nếu chưa đăng nhập)

        User user = (User) session.getAttribute("loggedInUser");

        if (user != null) {
            return ResponseEntity.ok(UserMapper.toResponse(user));
        }

        return ResponseEntity.status(401)
                .body(Map.of("error", "Chưa đăng nhập"));
    }
}

