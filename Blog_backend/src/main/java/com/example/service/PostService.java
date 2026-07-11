package com.example.service;

import com.example.dto.request.PostRequest;
import com.example.dto.response.PostResponse;

import java.util.List;

/**
 * Interface cung cấp các dịch vụ quản lý bài viết (Post).
 * Định nghĩa các thao tác CRUD bài viết, thống kê bài viết theo trạng thái (nháp/công khai),
 * và các phương thức tìm kiếm bài viết dành cho người dùng công cộng.
 */
public interface PostService {

    // ─── READ ──────────────────────────────────────────
    /**
     * Lấy danh sách tất cả các bài viết trong hệ thống, sắp xếp theo thời gian tạo mới nhất trước.
     * Thường dùng cho trang quản trị Admin.
     *
     * @return Danh sách chứa thông tin của các bài viết {@link PostResponse}
     */
    List<PostResponse> findAll();

    /**
     * Tìm kiếm bài viết chi tiết dựa trên mã định danh (ID).
     *
     * @param id Mã định danh của bài viết
     * @return Đối tượng thông tin bài viết tìm thấy {@link PostResponse}
     */
    PostResponse findById(Long id);

    // ─── CREATE ────────────────────────────────────────
    /**
     * Tạo một bài viết mới và gắn tác giả thực hiện.
     *
     * @param request  Dữ liệu yêu cầu tạo bài viết {@link PostRequest}
     * @param authorId Mã định danh của tác giả (lấy từ session đăng nhập)
     * @return Dữ liệu bài viết sau khi lưu thành công {@link PostResponse}
     */
    PostResponse create(PostRequest request, Long authorId);

    // ─── UPDATE ────────────────────────────────────────
    /**
     * Cập nhật nội dung bài viết hiện có theo mã định danh (ID).
     *
     * @param id      Mã định danh của bài viết cần cập nhật
     * @param request Dữ liệu cập nhật bài viết {@link PostRequest}
     * @return Dữ liệu bài viết sau khi được cập nhật thành công {@link PostResponse}
     */
    PostResponse update(Long id, PostRequest request);

    // ─── DELETE ────────────────────────────────────────
    /**
     * Xóa bài viết khỏi hệ thống theo mã định danh (ID).
     *
     * @param id Mã định danh của bài viết cần xóa
     */
    void deleteById(Long id);

    // ─── COUNT (Dashboard) ─────────────────────────────
    /**
     * Đếm tổng số lượng tất cả bài viết trong hệ thống (bao gồm cả nháp và công khai).
     *
     * @return Tổng số bài viết (kiểu long)
     */
    long countAll();

    /**
     * Đếm số lượng bài viết đã được đăng công khai (published = true).
     *
     * @return Số lượng bài viết công khai (kiểu long)
     */
    long countPublished();

    /**
     * Đếm số lượng bài viết đang ở trạng thái bản nháp (published = false).
     *
     * @return Số lượng bài viết nháp (kiểu long)
     */
    long countDraft();

    // ─── PUBLIC (User xem) ─────────────────────────────
    /**
     * Lấy danh sách tất cả các bài viết đã được đăng công khai (published = true),
     * sắp xếp theo thời gian tạo mới nhất trước.
     *
     * @return Danh sách bài viết công khai {@link PostResponse}
     */
    List<PostResponse> findPublished();

    /**
     * Lọc danh sách bài viết đã đăng công khai theo danh mục cụ thể.
     *
     * @param categoryId Mã định danh của danh mục cần lọc
     * @return Danh sách bài viết công khai thuộc danh mục {@link PostResponse}
     */
    List<PostResponse> findByCategory(Long categoryId);

    /**
     * Tìm kiếm các bài viết công khai có tiêu đề chứa từ khóa tìm kiếm (không phân biệt chữ hoa chữ thường).
     *
     * @param keyword Từ khóa tìm kiếm tiêu đề bài viết
     * @return Danh sách bài viết công khai khớp với từ khóa {@link PostResponse}
     */
    List<PostResponse> searchByTitle(String keyword);

    /**
     * Tìm kiếm chi tiết bài viết công khai dựa trên đường dẫn thân thiện (Slug).
     *
     * @param slug Chuỗi slug định danh duy nhất của bài viết
     * @return Thông tin bài viết tìm thấy {@link PostResponse}
     */
    PostResponse findBySlug(String slug);
}
