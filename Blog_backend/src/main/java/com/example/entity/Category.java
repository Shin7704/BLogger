package com.example.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Thực thể đại diện cho Danh mục bài viết (Category).
 * Sử dụng để phân loại các bài viết trong hệ thống blog.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "categories")
public class Category {

    /**
     * Mã định danh duy nhất của danh mục (Khóa chính, tự động tăng).
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Thời gian tạo danh mục. Không cho phép cập nhật sau khi đã lưu.
     */
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /**
     * Tên danh mục (không được trùng lặp, tối đa 100 ký tự).
     */
    @Column(nullable = false, unique = true, length = 100)
    private String name;

    /**
     * Đường dẫn thân thiện cho danh mục (không được trùng lặp, tối đa 150 ký tự).
     */
    @Column(unique = true, length = 150)
    private String slug;

    /**
     * Phương thức tự động thiết lập thời gian tạo trước khi thực thể được lưu vào cơ sở dữ liệu.
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}