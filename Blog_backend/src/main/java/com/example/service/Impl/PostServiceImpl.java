package com.example.service.impl;

import com.example.dto.request.PostRequest;
import com.example.dto.response.PostResponse;
import com.example.entity.Post;
import com.example.exception.ResourceNotFoundException;
import com.example.mapper.PostMapper;
import com.example.repository.PostRepo;
import com.example.service.PostService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Lớp triển khai các dịch vụ liên quan đến quản lý bài viết (PostServiceImpl).
 * Hỗ trợ các chức năng hiển thị bài viết công khai, lọc theo danh mục,
 * tìm kiếm theo từ khóa/slug, CRUD bài viết của Admin/Tác giả và thống kê dashboard.
 */
@Service
public class PostServiceImpl implements PostService {

    private final PostRepo postRepo;

    /**
     * Khởi tạo Service bài viết với dependency được Spring tự động nạp vào.
     *
     * @param postRepo Repository thực thi truy vấn bảng bài viết
     */
    public PostServiceImpl(PostRepo postRepo) {
        this.postRepo = postRepo;
    }

    // ═══════════════════════════════════════════════════════════
    // READ (Admin — tất cả bài viết)
    // ═══════════════════════════════════════════════════════════

    /**
     * Lấy toàn bộ danh sách bài viết hiện có trong hệ thống (dành cho Admin).
     * Sắp xếp bài viết mới nhất lên trên đầu.
     *
     * @return Danh sách DTO chứa thông tin tất cả bài viết
     */
    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> findAll() {
        // Truy vấn tất cả bài viết và sắp xếp theo thời gian tạo giảm dần
        return postRepo.findAllByOrderByCreatedAtDesc()
                .stream()
                // Ánh xạ từng thực thể bài viết sang DTO Response
                .map(PostMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Lấy thông tin chi tiết một bài viết theo ID.
     *
     * @param id Mã định danh của bài viết
     * @return DTO chứa thông tin bài viết
     * @throws ResourceNotFoundException Nếu không tìm thấy bài viết với ID được cung cấp
     */
    @Override
    @Transactional(readOnly = true)
    public PostResponse findById(Long id) {
        // Tìm bài viết trong CSDL theo ID, nếu trống sẽ báo lỗi
        Post post = postRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bài viết không tồn tại: " + id));
        // Ánh xạ kết quả sang DTO Response để trả về
        return PostMapper.toResponse(post);
    }

    // ═══════════════════════════════════════════════════════════
    // PUBLIC (User — chỉ bài đã published)
    // ═══════════════════════════════════════════════════════════

    /**
     * Lấy danh sách các bài viết đã được kích hoạt trạng thái đăng công khai.
     * Sắp xếp theo thứ tự mới nhất trước.
     *
     * @return Danh sách DTO chứa các bài viết công khai
     */
    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> findPublished() {
        // Chỉ lấy những bài viết có trường published = true từ DB
        return postRepo.findByPublishedTrueOrderByCreatedAtDesc()
                .stream()
                // Chuyển đổi dữ liệu thực thể sang DTO Response
                .map(PostMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Lọc danh sách bài viết đã đăng công khai theo ID của danh mục.
     * Sắp xếp bài mới nhất trước.
     *
     * @param categoryId ID của danh mục bài viết
     * @return Danh sách bài viết công khai thuộc danh mục tương ứng
     */
    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> findByCategory(Long categoryId) {
        // Truy vấn DB lấy bài viết có published = true và khớp với mã danh mục categoryId
        return postRepo.findByPublishedTrueAndCategoryIdOrderByCreatedAtDesc(categoryId)
                .stream()
                // Ánh xạ sang DTO Response
                .map(PostMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Tìm kiếm các bài viết công khai theo từ khóa trong tiêu đề.
     *
     * @param keyword Từ khóa cần tìm kiếm
     * @return Danh sách bài viết khớp với từ khóa
     */
    @Override
    @Transactional(readOnly = true)
    public List<PostResponse> searchByTitle(String keyword) {
        // Tìm kiếm các bài viết có published = true và tiêu đề chứa từ khóa (không phân biệt hoa/thường)
        return postRepo.findByPublishedTrueAndTitleContainingIgnoreCaseOrderByCreatedAtDesc(keyword)
                .stream()
                // Ánh xạ kết quả sang DTO
                .map(PostMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Tìm bài viết đã đăng công khai dựa vào đường dẫn Slug URL.
     *
     * @param slug Đường dẫn slug thân thiện của bài viết
     * @return DTO chứa thông tin bài viết
     * @throws ResourceNotFoundException Nếu không tìm thấy bài viết công khai nào khớp với slug
     */
    @Override
    @Transactional(readOnly = true)
    public PostResponse findBySlug(String slug) {
        // Truy vấn thực thể bài viết có published = true và trùng khớp slug duy nhất
        Post post = postRepo.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Bài viết không tồn tại với slug: " + slug));
        // Chuyển đổi và trả về DTO Response
        return PostMapper.toResponse(post);
    }

    // ═══════════════════════════════════════════════════════════
    // CREATE
    // ═══════════════════════════════════════════════════════════

    /**
     * Tạo bài viết mới và liên kết với mã tác giả.
     *
     * @param request  Dữ liệu yêu cầu tạo bài viết
     * @param authorId ID người tạo bài viết
     * @return DTO chứa thông tin bài viết đã được tạo thành công
     */
    @Override
    public PostResponse create(PostRequest request, Long authorId) {
        // Chuyển đổi DTO yêu cầu cùng mã tác giả thành thực thể Post Entity
        Post post = PostMapper.toEntity(request, authorId);
        // Lưu thông tin bài viết mới xuống database (tác vụ Create)
        Post saved = postRepo.save(post);
        // Trả về DTO Response tương ứng
        return PostMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // UPDATE
    // ═══════════════════════════════════════════════════════════

    /**
     * Cập nhật nội dung bài viết.
     *
     * @param id      ID bài viết cần sửa đổi
     * @param request Dữ liệu cập nhật mới
     * @return DTO chứa thông tin bài viết sau khi chỉnh sửa thành công
     * @throws ResourceNotFoundException Nếu bài viết cần sửa không tồn tại
     */
    @Override
    public PostResponse update(Long id, PostRequest request) {
        // Tìm thực thể bài viết hiện tại trong DB
        Post post = postRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bài viết không tồn tại: " + id));
        // Cập nhật các thay đổi từ request vào thực thể
        PostMapper.updateEntity(post, request);
        // Lưu lại dữ liệu chỉnh sửa vào DB (tác vụ Update)
        Post saved = postRepo.save(post);
        // Trả về DTO Response
        return PostMapper.toResponse(saved);
    }

    // ═══════════════════════════════════════════════════════════
    // DELETE & COUNT
    // ═══════════════════════════════════════════════════════════

    /**
     * Xóa bài viết khỏi cơ sở dữ liệu dựa trên ID.
     *
     * @param id ID bài viết cần xóa
     */
    @Override
    public void deleteById(Long id) {
        // Thực thi lệnh xóa bài viết có khóa chính bằng ID tương ứng (tác vụ Delete)
        postRepo.deleteById(id);
    }

    /**
     * Đếm tổng toàn bộ bài viết trong hệ thống.
     *
     * @return Tổng số lượng bài viết
     */
    @Override
    public long countAll() {
        // Đếm tổng số dòng dữ liệu trong bảng Post
        return postRepo.count();
    }

    /**
     * Đếm tổng số lượng bài viết đã công khai.
     *
     * @return Tổng số bài viết công khai
     */
    @Override
    public long countPublished() {
        // Đếm số dòng dữ liệu có published = true
        return postRepo.countByPublishedTrue();
    }

    /**
     * Đếm tổng số bài viết nháp (chưa đăng công khai).
     *
     * @return Tổng số bài viết nháp
     */
    @Override
    public long countDraft() {
        // Đếm số dòng dữ liệu có published = false
        return postRepo.countByPublishedFalse();
    }
}
