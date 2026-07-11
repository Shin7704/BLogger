package com.example.exception;

/**
 * Ngoại lệ được ném ra khi không tìm thấy tài nguyên yêu cầu trong hệ thống (HTTP 404 Not Found).
 */
public class ResourceNotFoundException extends RuntimeException{

    /**
     * Khởi tạo một ngoại lệ ResourceNotFoundException mới với thông điệp lỗi chi tiết.
     *
     * @param message thông điệp mô tả tài nguyên không tìm thấy
     */
    public  ResourceNotFoundException (String message){
        super(message);
    }
}