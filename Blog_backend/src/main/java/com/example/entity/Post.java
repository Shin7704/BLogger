package com.example.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Thực thể đại diện cho Bài viết (Post).
 * Lưu trữ thông tin chi tiết về các bài viết trên blog.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "posts")
public class Post {

    /**
     * Mã định danh duy nhất của bài viết (Khóa chính, tự động tăng).
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Thời gian tạo bài viết. Không cho phép cập nhật sau khi đã lưu.
     */
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /**
     * Tiêu đề của bài viết (tối đa 200 ký tự).
     */
    @Column(nullable = false, length = 200)
    private String title;

    /**
     * Đường dẫn thân thiện của bài viết (không được trùng lặp, tối đa 220 ký tự).
     */
    @Column(unique = true, length = 220)
    private String slug;

    /**
     * Nội dung chi tiết của bài viết (sử dụng kiểu LONGTEXT để lưu trữ tài liệu dài).
     */
    @Lob
    @Column(nullable = false ,columnDefinition = "LONGTEXT")
    private String content;

    /**
     * Trạng thái xuất bản của bài viết: false = nháp (draft), true = đã đăng công khai (published).
     */
    @Column(nullable = false)
    private boolean published = false;

    /**
     * Tác giả của bài viết (Mối quan hệ nhiều-một liên kết đến User, tải lười).
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    /**
     * Danh mục của bài viết (Mối quan hệ nhiều-một liên kết đến Category, tải lười).
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    /**
     * Phương thức tự động thiết lập thời gian tạo trước khi thực thể được lưu vào cơ sở dữ liệu.
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}