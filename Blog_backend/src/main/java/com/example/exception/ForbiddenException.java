package com.example.exception;

/**
 * Ngoại lệ được ném ra khi người dùng đã xác thực nhưng không có quyền truy cập vào tài nguyên yêu cầu (HTTP 403 Forbidden).
 */
public class ForbiddenException extends RuntimeException {

    /**
     * Khởi tạo một ngoại lệ ForbiddenException mới với thông điệp lỗi chi tiết.
     *
     * @param message thông điệp mô tả lý do truy cập bị từ chối
     */
    public ForbiddenException(String message) {
        super(message);
    }
}
