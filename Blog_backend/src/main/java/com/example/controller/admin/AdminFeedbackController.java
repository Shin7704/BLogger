package com.example.controller.admin;

import com.example.entity.Feedback;
import com.example.repository.FeedbackRepo;
import com.example.exception.ResourceNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller dành cho quản trị viên (Admin) quản lý và xem xét các ý kiến đóng góp, phản hồi từ người dùng.
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog/admin/feedbacks
 * Phân quyền chung: Yêu cầu quyền quản trị viên (Admin)
 */
@RestController
@RequestMapping("/api/blog/admin/feedbacks")
public class AdminFeedbackController {

    private final FeedbackRepo feedbackRepo;

    /**
     * Khởi tạo AdminFeedbackController với dependency tương ứng.
     *
     * @param feedbackRepo kho lưu trữ thông tin phản hồi trong cơ sở dữ liệu
     */
    public AdminFeedbackController(FeedbackRepo feedbackRepo) {
        this.feedbackRepo = feedbackRepo;
    }

    /**
     * Lấy danh sách toàn bộ các đóng góp ý kiến, phản hồi từ người dùng hiện có trong hệ thống.
     * <p>
     * Đường dẫn chi tiết: GET /api/blog/admin/feedbacks
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @return ResponseEntity chứa danh sách tất cả các ý kiến đóng góp (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<Feedback>> list() {
        // [Path Mapping]: GET /api/blog/admin/feedbacks
        // [Phân quyền]: Chỉ Admin
        // [Response Code]: 200 OK kèm danh sách các ý kiến đóng góp từ người dùng
        return ResponseEntity.ok(feedbackRepo.findAll());
    }

    /**
     * Xóa một ý kiến đóng góp theo ID cụ thể.
     * <p>
     * Đường dẫn chi tiết: DELETE /api/blog/admin/feedbacks/{id}
     * Phân quyền: Admin (Yêu cầu quyền quản trị viên)
     *
     * @param id ID của ý kiến đóng góp cần xóa
     * @return ResponseEntity chứa thông báo kết quả xóa đóng góp ý kiến thành công (200 OK)
     * @throws ResourceNotFoundException nếu ý kiến đóng góp không tồn tại với ID tương ứng (404 Not Found)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        // [Path Mapping]: DELETE /api/blog/admin/feedbacks/{id}
        // [Phân quyền]: Chỉ Admin
        // [Request Parameter]: Path Variable {id} là ID của phản hồi cần xóa
        // [Response Code]: 200 OK nếu xóa thành công, 404 Not Found nếu không tìm thấy phản hồi

        Feedback feedback = feedbackRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ý kiến đóng góp không tồn tại với ID: " + id));
        feedbackRepo.delete(feedback);
        return ResponseEntity.ok(Map.of("message", "Xóa đóng góp ý kiến thành công"));
    }
}

