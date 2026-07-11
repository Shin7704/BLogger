package com.example.service.impl;

import com.example.dto.request.RegisterRequest;
import com.example.dto.request.UpdateProfileRequest;
import com.example.dto.request.UserRequest;
import com.example.dto.response.UserResponse;
import com.example.entity.User;
import com.example.exception.DuplicateResourceException;
import com.example.exception.ResourceNotFoundException;
import com.example.mapper.UserMapper;
import com.example.repository.UserRepo;
import com.example.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Lớp triển khai các dịch vụ liên quan đến quản lý người dùng (UserServiceImpl).
 * Thực hiện các thao tác xác thực mật khẩu qua BCrypt, kiểm tra trùng lặp thông tin đăng ký (username, email),
 * quản lý CRUD thông tin người dùng dành cho Admin và cho phép người dùng tự cập nhật hồ sơ cá nhân.
 */
@Service
public class UserServiceImpl implements UserService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    /**
     * Hàm khởi tạo Service, Spring tự động inject UserRepo và PasswordEncoder cấu hình trong hệ thống.
     *
     * @param userRepo        Repository để tương tác dữ liệu người dùng
     * @param passwordEncoder Công cụ mã hóa và đối chiếu mật khẩu (thông dụng là BCrypt)
     */
    public UserServiceImpl(UserRepo userRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    // ═══════════════════════════════════════════════════════════
    // LOGIN (giữ lại cho backward compatibility, nhưng Spring Security
    // sẽ dùng CustomUserDetailsService thay vì method này)
    // ═══════════════════════════════════════════════════════════

    /**
     * Xác thực thông tin đăng nhập của người dùng.
     *
     * @param username Tên đăng nhập
     * @param password Mật khẩu gốc dạng raw do người dùng nhập
     * @return Optional chứa thực thể User nếu khớp tài khoản và mật khẩu, ngược lại trả về Optional.empty()
     */
    @Override
    public Optional<User> login(String username, String password) {
        // Tìm kiếm thông tin người dùng theo username trong cơ sở dữ liệu
        Optional<User> userOpt = userRepo.findByUsername(username);
        // Sử dụng PasswordEncoder để so sánh mật khẩu thô và mật khẩu đã băm (BCrypt) trong DB
        if (userOpt.isPresent() && passwordEncoder.matches(password, userOpt.get().getPassword())) {
            // Xác thực thành công, trả về thông tin User
            return userOpt;
        }
        // Xác thực thất bại hoặc tài khoản không tồn tại
        return Optional.empty();
    }

    // ═══════════════════════════════════════════════════════════
    // REGISTER — Đăng ký tài khoản mới
    // ═══════════════════════════════════════════════════════════

    /**
     * Đăng ký một tài khoản người dùng mới.
     * Kiểm tra tính hợp lệ của mật khẩu xác nhận, sự tồn tại duy nhất của username và email,
     * thực hiện băm mật khẩu thô bằng BCrypt trước khi lưu trữ vào DB.
     *
     * @param request Dữ liệu đăng ký từ Client
     * @return DTO chứa thông tin tài khoản đã đăng ký thành công
     * @throws DuplicateResourceException Nếu mật khẩu xác nhận không trùng khớp hoặc username/email bị trùng lặp
     */
    @Override
    public UserResponse register(RegisterRequest request) {
        // 1. Kiểm tra mật khẩu nhập vào và mật khẩu xác nhận có trùng khớp hoàn toàn không
        if (!request.getPassword().equals(request.getComfirmPassword())) {
            throw new DuplicateResourceException("Mật khẩu xác nhận không khớp");
        }

        // 2. Truy vấn cơ sở dữ liệu để kiểm tra username đã có người đăng ký chưa
        if (userRepo.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException(
                    "Username đã tồn tại: " + request.getUsername());
        }

        // 3. Truy vấn cơ sở dữ liệu để kiểm tra email đã tồn tại trên hệ thống chưa
        if (userRepo.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException(
                    "Email đã tồn tại: " + request.getEmail());
        }

        // 4. Ánh xạ dữ liệu đăng ký sang thực thể User Entity
        User user = UserMapper.toEntityFromRegister(request);

        // 5. Băm mật khẩu thô bằng BCrypt để đảm bảo an toàn thông tin trước khi ghi nhận vào CSDL
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // 6. Thực hiện lưu thực thể người dùng mới vào DB (tác vụ Create)
        User saved = userRepo.save(user);
        
        // 7. Chuyển đổi thực thể đã lưu thành DTO Response và trả về kết quả
        return UserMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // READ
    // ═══════════════════════════════════════════════════════════

    /**
     * Lấy toàn bộ danh sách người dùng trong hệ thống (dành cho Admin quản lý).
     *
     * @return Danh sách DTO chứa thông tin toàn bộ người dùng
     */
    @Override
    public List<UserResponse> findAll() {
        // Lấy tất cả bản ghi từ bảng User trong CSDL
        return userRepo.findAll()
                .stream()
                // Chuyển đổi từng thực thể User sang UserResponse DTO
                .map(UserMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Tìm thông tin tài khoản người dùng theo ID.
     *
     * @param id ID của người dùng cần tìm
     * @return DTO thông tin người dùng tương ứng
     * @throws ResourceNotFoundException Nếu ID không khớp với bất kỳ tài khoản nào
     */
    @Override
    public UserResponse findById(Long id) {
        // Truy vấn thực thể người dùng từ DB, báo lỗi nếu không thấy bản ghi nào
        User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại: " + id));
        // Ánh xạ và trả về DTO
        return UserMapper.toResponse(user);
    }

    // ═══════════════════════════════════════════════════════════
    // CREATE (Admin tạo user)
    // ═══════════════════════════════════════════════════════════

    /**
     * Admin tạo mới một tài khoản người dùng.
     * Tự động băm mật khẩu thô của người dùng nếu có truyền vào.
     *
     * @param request Dữ liệu tạo tài khoản người dùng mới
     * @return DTO thông tin tài khoản được lưu thành công
     */
    @Override
    public UserResponse create(UserRequest request) {
        // Ánh xạ dữ liệu yêu cầu từ DTO thành thực thể User
        User user = UserMapper.toEntity(request);
        // Kiểm tra xem mật khẩu có được cung cấp hay không để thực hiện băm bảo mật
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            // Mã hóa mật khẩu bằng BCrypt
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        // Lưu trữ thông tin tài khoản mới (tác vụ Create)
        User saved = userRepo.save(user);
        // Trả về DTO Response
        return UserMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // UPDATE (Admin sửa user)
    // ═══════════════════════════════════════════════════════════

    /**
     * Admin cập nhật thông tin tài khoản của một người dùng.
     * Thực hiện kiểm tra và mã hóa lại mật khẩu nếu Admin cập nhật mật khẩu mới cho user đó.
     *
     * @param id      ID người dùng cần sửa đổi
     * @param request Dữ liệu cập nhật mới
     * @return DTO thông tin tài khoản sau khi lưu thành công
     * @throws ResourceNotFoundException Nếu ID người dùng cần sửa không tồn tại
     */
    @Override
    public UserResponse update(Long id, UserRequest request) {
        // Đảm bảo người dùng cần cập nhật có tồn tại trong hệ thống
        User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại: " + id));
        // Ánh xạ các thông tin thay đổi vào thực thể hiện có
        UserMapper.updateEntity(user, request);
        // Kiểm tra nếu có yêu cầu thay đổi mật khẩu (không để trống và không null)
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            // Băm mật khẩu mới bằng BCrypt trước khi ghi nhận thay đổi
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        // Lưu thực thể đã cập nhật xuống DB (tác vụ Update)
        User saved = userRepo.save(user);
        // Trả về kết quả dạng DTO
        return UserMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // UPDATE PROFILE (User tự sửa thông tin)
    // ═══════════════════════════════════════════════════════════

    /**
     * Người dùng tự sửa thông tin cá nhân của mình (hồ sơ, email, họ tên, đổi mật khẩu).
     *
     * @param id      ID của tài khoản người dùng đang đăng nhập
     * @param request Dữ liệu cập nhật hồ sơ cá nhân
     * @return DTO chứa thông tin cập nhật mới nhất
     * @throws ResourceNotFoundException Nếu tài khoản người dùng không được tìm thấy
     */
    @Override
    public UserResponse updateProfile(Long id, UpdateProfileRequest request) {
        // Tìm thực thể người dùng theo ID session
        User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại: " + id));
        // Cập nhật thông tin profile theo yêu cầu người dùng
        UserMapper.updateProfile(user, request);
        // Kiểm tra nếu người dùng muốn đổi mật khẩu mới
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            // Mã hóa băm mật khẩu mới qua BCrypt
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        // Lưu các thay đổi xuống DB (tác vụ Update)
        User saved = userRepo.save(user);
        // Trả về DTO Response mới
        return UserMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // DELETE
    // ═══════════════════════════════════════════════════════════

    /**
     * Xóa tài khoản người dùng theo ID.
     *
     * @param id ID của tài khoản cần xóa khỏi hệ thống
     */
    @Override
    public void deleteById(Long id) {
        // Thực thi truy vấn xóa dòng dữ liệu người dùng khỏi bảng tương ứng trong DB (tác vụ Delete)
        userRepo.deleteById(id);
    }

    // ═══════════════════════════════════════════════════════════
    // COUNT
    // ═══════════════════════════════════════════════════════════

    /**
     * Thống kê tổng số tài khoản đang đăng ký trên hệ thống.
     *
     * @return Tổng số người dùng
     */
    @Override
    public long countAll() {
        // Đếm tổng số bản ghi trong bảng User
        return userRepo.count();
    }
}
