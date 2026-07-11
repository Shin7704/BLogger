package com.example.repository;

import com.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Kho lưu trữ (Repository) cho thực thể User.
 * Cung cấp các phương thức truy vấn và thao tác dữ liệu người dùng (User) trong cơ sở dữ liệu.
 */
public interface UserRepo extends JpaRepository<User, Long> {

    /**
     * Tìm kiếm người dùng theo tên đăng nhập (username).
     * Phục vụ cho quá trình đăng nhập và xác thực.
     *
     * @param username tên đăng nhập cần tìm
     * @return một Optional chứa người dùng nếu tìm thấy, ngược lại trả về rỗng
     */
    Optional<User> findByUsername(String username);

    /**
     * Tìm kiếm người dùng dựa trên tên đăng nhập và mật khẩu (đã mã hóa).
     * Dùng để xác thực thông tin đăng nhập trực tiếp.
     *
     * @param username tên đăng nhập
     * @param password mật khẩu
     * @return một Optional chứa người dùng nếu thông tin chính xác, ngược lại trả về rỗng
     */
    Optional<User> findByUsernameAndPassword(String username, String password);

    /**
     * Kiểm tra xem tên đăng nhập (username) đã tồn tại trong hệ thống hay chưa.
     * Dùng khi đăng ký tài khoản mới.
     *
     * @param username tên đăng nhập cần kiểm tra
     * @return true nếu tên đăng nhập đã tồn tại, ngược lại trả về false
     */
    Boolean existsByUsername(String username);

    /**
     * Kiểm tra xem địa chỉ email đã tồn tại trong hệ thống hay chưa.
     * Dùng khi đăng ký tài khoản mới.
     *
     * @param email email cần kiểm tra
     * @return true nếu email đã tồn tại, ngược lại trả về false
     */
    Boolean existsByEmail(String email);
}
