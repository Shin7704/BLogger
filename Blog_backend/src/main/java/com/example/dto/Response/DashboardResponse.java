package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Phản hồi số liệu thống kê trang quản trị (DashboardResponse).
 * <p>
 * Lớp này làm DTO để truyền tải các số liệu phân tích tổng quan của hệ thống Blog (tổng số bài viết, số lượng bản nháp,
 * số bài viết đã công khai, tổng danh mục, bình luận, và tổng số người dùng) về hiển thị trên giao diện Dashboard của Admin.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    /**
     * Tổng số lượng bài viết (bao gồm cả bài nháp và bài đã đăng) trong hệ thống.
     */
    private long totalPosts;

    /**
     * Số lượng bài viết đã được đăng công khai.
     */
    private long publishedPosts;

    /**
     * Số lượng bài viết hiện đang ở trạng thái bản nháp.
     */
    private long draftPosts;

    /**
     * Tổng số lượng danh mục bài viết.
     */
    private long totalCategories;

    /**
     * Tổng số lượng bình luận từ người dùng.
     */
    private long totalComments;

    /**
     * Tổng số lượng tài khoản người dùng đăng ký trên hệ thống.
     */
    private long totalUsers;
}
