package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Phản hồi thông tin lỗi hệ thống (ErrorResponse).
 * <p>
 * Lớp DTO này được sử dụng để đóng gói và trả về định dạng thông báo lỗi chuẩn (JSON)
 * cho Client khi có bất kỳ ngoại lệ (exception) nào xảy ra trong ứng dụng.
 * </p>
 * <p>
 * Ví dụ cấu trúc JSON trả về:
 * <pre>
 * {
 *   "status": 404,
 *   "error": "Not Found",
 *   "message": "Bài viết không tồn tại: 999",
 *   "timestamp": "2026-07-12T02:41:47"
 * }
 * </pre>
 * </p>
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ErrorResponse {

    /**
     * Mã trạng thái HTTP (ví dụ: 400, 401, 403, 404, 500,...).
     */
    private int status;

    /**
     * Tên mô tả ngắn gọn về mã lỗi HTTP tương ứng (ví dụ: "Bad Request", "Unauthorized", "Not Found",...).
     */
    private String error;

    /**
     * Thông điệp giải thích chi tiết về nguyên nhân gây ra lỗi.
     */
    private String message;

    /**
     * Thời điểm xảy ra sự cố lỗi trên hệ thống Server.
     */
    private LocalDateTime timestamp;
}
