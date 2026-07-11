package com.example.service;

import com.example.dto.request.RegisterRequest;
import com.example.dto.request.UpdateProfileRequest;
import com.example.dto.request.UserRequest;
import com.example.dto.response.UserResponse;
import com.example.entity.User;

import java.util.List;
import java.util.Optional;

/**
 * Interface cung cấp các dịch vụ quản lý người dùng (User).
 * Định nghĩa các thao tác CRUD người dùng, xác thực đăng nhập, đăng ký tài khoản mới,
 * cập nhật thông tin cá nhân và thống kê người dùng trên hệ thống.
 */
public interface UserService {

    // ─── LOGIN ─────────────────────────────────────────
    /**
     * Xác thực thông tin đăng nhập của người dùng dựa trên tài khoản và mật khẩu.
     *
     * @param username Tên tài khoản đăng nhập
     * @param password Mật khẩu chưa mã hóa (raw password)
     * @return Một {@link Optional} chứa thực thể người dùng {@link User} nếu xác thực thành công,
     *         ngược lại trả về {@link Optional#empty()}
     */
    Optional<User> login(String username, String password);

    // ─── READ ──────────────────────────────────────────
    /**
     * Lấy danh sách tất cả người dùng trong hệ thống.
     * Thường sử dụng cho mục đích quản lý của Admin.
     *
     * @return Danh sách chứa thông tin của các người dùng {@link UserResponse}
     */
    List<UserResponse> findAll();

    /**
     * Tìm kiếm thông tin người dùng theo mã định danh (ID).
     *
     * @param id Mã định danh của người dùng cần tìm
     * @return Đối tượng chứa thông tin chi tiết của người dùng {@link UserResponse}
     */
    UserResponse findById(Long id);

    // ─── CREATE ────────────────────────────────────────
    /**
     * Tạo mới một người dùng (tác vụ của Admin).
     *
     * @param request Đối tượng chứa thông tin tài khoản cần tạo mới {@link UserRequest}
     * @return Dữ liệu người dùng sau khi lưu thành công {@link UserResponse}
     */
    UserResponse create(UserRequest request);

    // ─── UPDATE ────────────────────────────────────────
    /**
     * Cập nhật thông tin chi tiết của người dùng theo mã định danh (ID) (tác vụ của Admin).
     *
     * @param id      Mã định danh của người dùng cần cập nhật
     * @param request Dữ liệu cập nhật người dùng {@link UserRequest}
     * @return Dữ liệu người dùng sau khi được cập nhật thành công {@link UserResponse}
     */
    UserResponse update(Long id, UserRequest request);

    // ─── DELETE ────────────────────────────────────────
    /**
     * Xóa tài khoản người dùng khỏi hệ thống theo mã định danh (ID).
     *
     * @param id Mã định danh của người dùng cần xóa
     */
    void deleteById(Long id);

    // ─── COUNT (Dashboard) ─────────────────────────────
    /**
     * Đếm tổng số lượng tài khoản người dùng hiện có trong hệ thống.
     *
     * @return Tổng số lượng người dùng (kiểu long)
     */
    long countAll();

    // ─── REGISTER (User đăng ký) ──────────────────────
    /**
     * Cho phép người dùng tự đăng ký tài khoản mới trên hệ thống.
     * Thực hiện kiểm tra trùng lặp thông tin và mã hóa mật khẩu trước khi lưu trữ.
     *
     * @param request Yêu cầu đăng ký chứa thông tin tài khoản mới {@link RegisterRequest}
     * @return Thông tin tài khoản sau khi đăng ký thành công {@link UserResponse}
     */
    UserResponse register(RegisterRequest request);

    // ─── UPDATE PROFILE (User sửa thông tin) ──────────
    /**
     * Cho phép người dùng tự cập nhật thông tin cá nhân (họ tên, email, mật khẩu mới...).
     *
     * @param id      Mã định danh của người dùng hiện tại
     * @param request Dữ liệu yêu cầu cập nhật thông tin cá nhân {@link UpdateProfileRequest}
     * @return Dữ liệu người dùng sau khi cập nhật thành công {@link UserResponse}
     */
    UserResponse updateProfile(Long id, UpdateProfileRequest request);
}
