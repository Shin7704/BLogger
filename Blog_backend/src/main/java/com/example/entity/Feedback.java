package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Thực thể đại diện cho Ý kiến phản hồi (Feedback).
 * Lưu trữ thông tin liên hệ và ý kiến của độc giả gửi đến hệ thống.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "feedbacks")
public class Feedback {

    /**
     * Mã định danh duy nhất của phản hồi (Khóa chính, tự động tăng).
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Họ tên của người gửi phản hồi (tối đa 100 ký tự).
     */
    @Column(nullable = false, length = 100)
    private String name;

    /**
     * Địa chỉ Email của người gửi phản hồi (tối đa 100 ký tự).
     */
    @Column(nullable = false, length = 100)
    private String email;

    /**
     * Tiêu đề của phản hồi (tối đa 150 ký tự).
     */
    @Column(nullable = false, length = 150)
    private String subject;

    /**
     * Nội dung chi tiết của ý kiến phản hồi.
     */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    /**
     * Thời gian gửi phản hồi. Không cho phép cập nhật sau khi đã lưu.
     */
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /**
     * Phương thức tự động thiết lập thời gian tạo trước khi thực thể được lưu vào cơ sở dữ liệu.
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
