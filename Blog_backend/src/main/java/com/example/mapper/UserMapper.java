package com.example.mapper;

import com.example.dto.request.RegisterRequest;
import com.example.dto.request.UpdateProfileRequest;
import com.example.dto.request.UserRequest;
import com.example.dto.response.UserResponse;
import com.example.entity.User;

/**
 * Lớp ánh xạ (Mapper) để chuyển đổi giữa thực thể User và các đối tượng DTO (Request/Response).
 *
 * Luồng di chuyển dữ liệu:
 * - Gửi lên: Client (React) → RegisterRequest/UserRequest → [UserMapper] → User Entity → Cơ sở dữ liệu.
 * - Phản hồi: Cơ sở dữ liệu → User Entity → [UserMapper] → UserResponse → Client (React).
 */
public class UserMapper {

    /**
     * Khởi tạo private để ngăn việc tạo thực thể của lớp tiện ích (Utility Class).
     */
    private UserMapper() {
    }

    // ===================================================================
    // CHIỀU RA: Entity → Response (trả dữ liệu cho React)
    // ===================================================================

    /**
     * Chuyển đổi từ thực thể User sang đối tượng phản hồi UserResponse.
     * ⚠️ Bảo mật: Tuyệt đối không sao chép mật khẩu sang đối tượng Response để tránh rò rỉ dữ liệu lên phía Client.
     *
     * @param user thực thể người dùng từ cơ sở dữ liệu
     * @return đối tượng UserResponse chứa thông tin cá nhân cơ bản, hoặc null nếu đầu vào là null
     */
    public static UserResponse toResponse(User user) {
        if (user == null) return null;

        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setEmail(user.getEmail());
        response.setAdmin(user.isAdmin());
        response.setCreatedAt(user.getCreatedAt());
        return response;
    }

    // ===================================================================
    // CHIỀU VÀO: Request → Entity (tạo mới — Admin dùng)
    // ===================================================================

    /**
     * Chuyển đổi từ UserRequest sang thực thể User mới (dành cho quản trị viên tạo tài khoản mới).
     *
     * @param request dữ liệu yêu cầu tạo mới tài khoản từ Admin
     * @return thực thể User mới được thiết lập thông tin ban đầu, mật khẩu thô sẽ được mã hóa tại tầng Service
     */
    public static User toEntity(UserRequest request) {
        if (request == null) return null;

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword()); // Mật khẩu sẽ được mã hóa (ví dụ: BCrypt) tại Service trước khi lưu
        user.setEmail(request.getEmail());
        user.setAdmin(request.isAdmin());
        return user;
    }

    // ===================================================================
    // CẬP NHẬT: Admin sửa user (có thể sửa quyền admin)
    // ===================================================================

    /**
     * Cập nhật thông tin thực thể User hiện tại từ dữ liệu UserRequest (dành cho quản trị viên cập nhật người dùng).
     * Cho phép thay đổi vai trò quản trị (admin). Mật khẩu thay đổi sẽ được xử lý mã hóa riêng ở tầng Service.
     *
     * @param user thực thể người dùng hiện có trong cơ sở dữ liệu
     * @param request thông tin chỉnh sửa từ Admin
     */
    public static void updateEntity(User user, UserRequest request) {
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setAdmin(request.isAdmin()); // Admin có quyền cấp hoặc hủy quyền quản trị
        // Mật khẩu thay đổi (nếu có) sẽ được kiểm tra và mã hóa riêng ở tầng Service
    }

    // ===================================================================
    // ĐĂNG KÝ: RegisterRequest → Entity (user đăng ký)
    // ===================================================================

    /**
     * Chuyển đổi dữ liệu đăng ký RegisterRequest thành thực thể User (dành cho độc giả tự đăng ký tài khoản).
     * ⚠️ Bảo mật: Luôn mặc định gán admin = false để ngăn chặn việc người dùng tự nâng quyền quản trị hệ thống.
     *
     * @param request thông tin đăng ký tài khoản từ độc giả
     * @return thực thể User mặc định vai trò thông thường, hoặc null nếu request là null
     */
    public static User toEntityFromRegister(RegisterRequest request) {
        if (request == null) return null;

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword()); // Mật khẩu thô sẽ được mã hóa tại tầng Service
        user.setEmail(request.getEmail());
        user.setAdmin(false); // Thiết lập mặc định là người dùng thường để đảm bảo bảo mật
        return user;
    }

    // ===================================================================
    // CẬP NHẬT PROFILE: User tự sửa thông tin (KHÔNG sửa được quyền admin)
    // ===================================================================

    /**
     * Cập nhật thông tin hồ sơ cá nhân của người dùng hiện tại từ UpdateProfileRequest.
     * ⚠️ Bảo mật: Không cập nhật trường admin, tránh việc người dùng lợi dụng lỗ hổng để tự nâng quyền.
     *
     * @param user thực thể người dùng hiện tại của phiên đăng nhập
     * @param request thông tin hồ sơ cập nhật mới
     */
    public static void updateProfile(User user, UpdateProfileRequest request) {
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        // Mật khẩu mới (nếu có) sẽ được xử lý và mã hóa riêng ở tầng Service
        // Tuyệt đối KHÔNG thay đổi thuộc tính admin tại đây
    }
}
