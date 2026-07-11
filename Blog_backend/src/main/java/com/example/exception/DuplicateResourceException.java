package com.example.exception;

/**
 * Ngoại lệ được ném ra khi có yêu cầu tạo mới hoặc cập nhật tài nguyên bị trùng lặp dữ liệu (như tên đăng nhập, email, tên danh mục).
 */
public class DuplicateResourceException extends RuntimeException {

    /**
     * Khởi tạo một ngoại lệ DuplicateResourceException mới với thông điệp lỗi chi tiết.
     *
     * @param message thông điệp mô tả lỗi trùng lặp tài nguyên
     */
    public DuplicateResourceException(String message) {
        super(message);
    }
}
