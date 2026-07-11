package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Phản hồi thông tin danh mục (CategoryResponse).
 * <p>
 * Lớp này làm DTO để đóng gói và trả về thông tin chi tiết của danh mục bài viết cho Client.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CategoryResponse {

    /**
     * Mã định danh (ID) duy nhất của danh mục trong cơ sở dữ liệu.
     */
    private Long id;

    /**
     * Tên hiển thị của danh mục.
     */
    private String name;

    /**
     * Đường dẫn thân thiện (Slug) của danh mục dùng trong URL.
     */
    private String slug;

    /**
     * Thời điểm danh mục được khởi tạo trong hệ thống.
     */
    private LocalDateTime createdAt;
}