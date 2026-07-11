package com.example.controller.pub;

import com.example.dto.request.FeedbackRequest;
import com.example.entity.Feedback;
import com.example.repository.FeedbackRepo;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * REST Controller công khai dành cho việc tiếp nhận đóng góp ý kiến, phản hồi hoặc liên hệ từ phía người dùng (không cần đăng nhập).
 * <p>
 * Đường dẫn gốc (Base Path): /api/blog
 * Phân quyền chung: Công khai (PermitAll - Không yêu cầu đăng nhập)
 */
@RestController
@RequestMapping("/api/blog")
public class PublicFeedbackController {

    private final FeedbackRepo feedbackRepo;

    /**
     * Khởi tạo PublicFeedbackController với dependency được Spring tự động nạp.
     *
     * @param feedbackRepo kho lưu trữ thông tin phản hồi trong cơ sở dữ liệu
     */
    public PublicFeedbackController(FeedbackRepo feedbackRepo) {
        this.feedbackRepo = feedbackRepo;
    }

    /**
     * Gửi đóng góp ý kiến phản hồi mới từ người dùng công khai.
     * <p>
     * Đường dẫn chi tiết: POST /api/blog/feedbacks
     * Phân quyền: Công khai (PermitAll - Không yêu cầu đăng nhập)
     *
     * @param req đối tượng chứa thông tin phản hồi (tên, email, chủ đề, nội dung), được tự động validate bằng @Valid
     * @return ResponseEntity chứa thông báo kết quả gửi thành công (200 OK)
     */
    @PostMapping("/feedbacks")
    public ResponseEntity<?> submitFeedback(@Valid @RequestBody FeedbackRequest req) {
        // [Path Mapping]: POST /api/blog/feedbacks
        // [Phân quyền]: Công khai (Public)
        // [Request Parameter]: Request Body chứa FeedbackRequest (tên, email, chủ đề, nội dung)
        // [Response Code]: 200 OK kèm thông báo thành công

        // Tạo đối tượng Feedback entity mới để lưu xuống DB
        Feedback f = new Feedback();

        // Gán các trường dữ liệu từ DTO sang Entity
        f.setName(req.getName());
        f.setEmail(req.getEmail());
        f.setSubject(req.getSubject());
        f.setContent(req.getContent());

        // Lưu Feedback xuống cơ sở dữ liệu (thực hiện truy vấn INSERT)
        feedbackRepo.save(f);

        // Trả phản hồi về client
        return ResponseEntity.ok(
                Map.of("message", "Gửi đóng góp ý kiến thành công")
        );
    }
}
