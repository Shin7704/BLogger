package com.example.exception;

import com.example.dto.response.ErrorResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

/**
 * Bộ xử lý ngoại lệ toàn cục (Global Exception Handler) cho toàn bộ ứng dụng.
 * Đánh dấu bằng @RestControllerAdvice để tự động bắt các ngoại lệ được ném ra từ các Controller
 * và chuyển đổi chúng thành cấu trúc phản hồi lỗi chuẩn (ErrorResponse) định dạng JSON.
 */
@RestControllerAdvice
public class GlobalException {

    /**
     * Bắt ngoại lệ ResourceNotFoundException khi không tìm thấy tài nguyên (HTTP 404 Not Found).
     *
     * @param ex ngoại lệ được ném ra
     * @return ResponseEntity chứa thông tin chi tiết lỗi và mã trạng thái 404
     */
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse error = new ErrorResponse(404, "Not Found", ex.getMessage(), LocalDateTime.now());
        return ResponseEntity.status(404).body(error);
    }

    /**
     * Bắt ngoại lệ DuplicateResourceException khi tài nguyên bị trùng lặp dữ liệu (HTTP 409 Conflict).
     *
     * @param ex ngoại lệ được ném ra
     * @return ResponseEntity chứa thông tin chi tiết lỗi và mã trạng thái 409
     */
    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ErrorResponse> handleDuplicate(DuplicateResourceException ex) {
        ErrorResponse error = new ErrorResponse(409, "Conflict", ex.getMessage(), LocalDateTime.now());
        return ResponseEntity.status(409).body(error);
    }

    /**
     * Bắt ngoại lệ UnauthorizedException khi truy cập yêu cầu xác thực nhưng không hợp lệ (HTTP 401 Unauthorized).
     *
     * @param ex ngoại lệ được ném ra
     * @return ResponseEntity chứa thông tin chi tiết lỗi và mã trạng thái 401
     */
    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<ErrorResponse> handleUnauthorized(UnauthorizedException ex) {
        ErrorResponse error = new ErrorResponse(401, "Unauthorized", ex.getMessage(), LocalDateTime.now());
        return ResponseEntity.status(401).body(error);
    }

    /**
     * Bắt ngoại lệ ForbiddenException khi người dùng không có quyền truy cập vào tài nguyên (HTTP 403 Forbidden).
     *
     * @param ex ngoại lệ được ném ra
     * @return ResponseEntity chứa thông tin chi tiết lỗi và mã trạng thái 403
     */
    @ExceptionHandler(ForbiddenException.class)
    public ResponseEntity<ErrorResponse> handleForbidden(ForbiddenException ex) {
        ErrorResponse error = new ErrorResponse(403, "Forbidden", ex.getMessage(), LocalDateTime.now());
        return ResponseEntity.status(403).body(error);
    }

    /**
     * Bắt lỗi xác thực thông tin đăng nhập sai của Spring Security (HTTP 401 Unauthorized).
     *
     * @param ex ngoại lệ đăng nhập sai thông tin
     * @return ResponseEntity chứa thông báo lỗi tiếng Việt thân thiện và mã trạng thái 401
     */
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ErrorResponse> handleBadCredentials(BadCredentialsException ex) {
        ErrorResponse error = new ErrorResponse(401, "Unauthorized",
                "Sai tên đăng nhập hoặc mật khẩu", LocalDateTime.now());
        return ResponseEntity.status(401).body(error);
    }

    /**
     * Bắt các lỗi ràng buộc dữ liệu đầu vào (Validation Error) khi sử dụng @Valid ở DTO (HTTP 400 Bad Request).
     * Ghép nối tất cả các thông báo lỗi của các trường dữ liệu không hợp lệ.
     *
     * @param ex ngoại lệ vi phạm ràng buộc dữ liệu đầu vào
     * @return ResponseEntity chứa danh sách chi tiết các trường bị lỗi và mã trạng thái 400
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
                .map(fieldError -> fieldError.getField() + ": " + fieldError.getDefaultMessage())
                .collect(Collectors.joining(", "));
        ErrorResponse error = new ErrorResponse(400, "Bad Request", message, LocalDateTime.now());
        return ResponseEntity.status(400).body(error);
    }

    /**
     * Bắt tất cả các loại ngoại lệ không được xử lý cụ thể khác (HTTP 500 Internal Server Error).
     *
     * @param ex ngoại lệ hệ thống bất ngờ phát sinh
     * @return ResponseEntity chứa thông báo lỗi chung và mã trạng thái 500
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneral(Exception ex) {
        ErrorResponse error = new ErrorResponse(500, "Internal Server Error", ex.getMessage(), LocalDateTime.now());
        return ResponseEntity.status(500).body(error);
    }
}
