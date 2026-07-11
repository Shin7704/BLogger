package com.example.exception;

/**
 * Ngoại lệ được ném ra khi người dùng chưa xác thực hoặc phiên làm việc đã hết hạn nhưng cố gắng truy cập tài nguyên yêu cầu xác thực (HTTP 401 Unauthorized).
 */
public class UnauthorizedException extends RuntimeException {

    /**
     * Khởi tạo một ngoại lệ UnauthorizedException mới với thông điệp lỗi chi tiết.
     *
     * @param message thông điệp mô tả lý do chưa được xác thực
     */
    public UnauthorizedException(String message) {
        super(message);
    }
}
