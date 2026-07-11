package com.example.repository;

import com.example.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/**
 * Kho lưu trữ (Repository) cho thực thể Post.
 * Cung cấp các phương thức truy vấn và thao tác dữ liệu bài viết (Post) trong cơ sở dữ liệu.
 */
public interface PostRepo extends JpaRepository<Post, Long> {

    /**
     * Đếm tổng số bài viết đã xuất bản công khai.
     * Thường dùng cho trang Dashboard thống kê của quản trị viên.
     *
     * @return số lượng bài viết đã xuất bản
     */
    long countByPublishedTrue();

    /**
     * Đếm tổng số bài viết đang ở trạng thái bản nháp.
     *
     * @return số lượng bài viết nháp
     */
    long countByPublishedFalse();

    /**
     * Lấy tất cả bài viết sắp xếp theo thời gian tạo giảm dần (mới nhất trước).
     *
     * @return danh sách tất cả bài viết đã sắp xếp
     */
    List<Post> findAllByOrderByCreatedAtDesc();

    /**
     * Lấy danh sách các bài viết đã xuất bản công khai, sắp xếp theo thời gian tạo giảm dần.
     * Dành cho người dùng (User) xem trên trang chủ hoặc danh sách chung.
     *
     * @return danh sách bài viết đã xuất bản và sắp xếp mới nhất
     */
    List<Post> findByPublishedTrueOrderByCreatedAtDesc();

    /**
     * Lọc các bài viết đã xuất bản theo mã danh mục, sắp xếp mới nhất trước.
     *
     * @param categoryId mã định danh danh mục bài viết
     * @return danh sách các bài viết thuộc danh mục chỉ định
     */
    List<Post> findByPublishedTrueAndCategoryIdOrderByCreatedAtDesc(Long categoryId);

    /**
     * Tìm kiếm các bài viết đã xuất bản theo từ khóa trong tiêu đề bài viết (không phân biệt hoa thường).
     *
     * @param keyword từ khóa tìm kiếm
     * @return danh sách bài viết khớp với từ khóa
     */
    List<Post> findByPublishedTrueAndTitleContainingIgnoreCaseOrderByCreatedAtDesc(String keyword);

    /**
     * Tìm kiếm một bài viết đã xuất bản dựa trên đường dẫn thân thiện (slug).
     * Dùng cho người dùng truy cập bài viết chi tiết qua URL.
     *
     * @param slug đường dẫn thân thiện của bài viết
     * @return một Optional chứa bài viết nếu tìm thấy và đã xuất bản, ngược lại trả về rỗng
     */
    Optional<Post> findBySlugAndPublishedTrue(String slug);
}
