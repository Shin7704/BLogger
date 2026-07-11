package com.example.mapper;

import com.example.dto.request.PostRequest;
import com.example.dto.response.PostResponse;
import com.example.entity.Category;
import com.example.entity.Post;
import com.example.entity.User;

/**
 * Lớp ánh xạ (Mapper) để chuyển đổi giữa thực thể Post và các đối tượng DTO (Request/Response).
 * Hỗ trợ chuyển đổi dữ liệu hai chiều và làm phẳng (flatten) cấu trúc dữ liệu liên kết (Author, Category).
 */
public class PostMapper {

    /**
     * Khởi tạo private để ngăn việc tạo thực thể của lớp tiện ích (Utility Class).
     */
    private PostMapper() {
    }

    // ===================================================================
    // CHIỀU RA: Entity → Response
    // ===================================================================

    /**
     * Chuyển đổi từ thực thể Post sang đối tượng phản hồi PostResponse.
     * Áp dụng kỹ thuật "Làm phẳng" (Flatten) bằng cách trích xuất ID và tên của tác giả và danh mục 
     * thay vì trả về toàn bộ thực thể lồng nhau, giúp tối ưu hóa băng thông truyền tải.
     *
     * @param post thực thể bài viết được tải lên từ cơ sở dữ liệu (trong phạm vi giao dịch @Transactional)
     * @return đối tượng PostResponse chứa thông tin đầy đủ gửi về phía Client React, hoặc null nếu đầu vào là null
     */
    public static PostResponse toResponse(Post post) {
        if (post == null)
            return null;

        PostResponse response = new PostResponse();
        response.setId(post.getId()); // ID bài viết
        response.setTitle(post.getTitle()); // Tiêu đề bài viết
        response.setSlug(post.getSlug()); // Slug bài viết dùng cho URL thân thiện
        response.setContent(post.getContent()); // Nội dung chi tiết bài viết
        response.setPublished(post.isPublished()); // Trạng thái đã xuất bản
        response.setCreatedAt(post.getCreatedAt()); // Thời gian tạo bài viết

        // --- Làm phẳng thông tin Author (Mối quan hệ nhiều-một, lấy id + tên đăng nhập) ---
        if (post.getAuthor() != null) {
            response.setAuthorId(post.getAuthor().getId());
            response.setAuthorName(post.getAuthor().getUsername());
        }

        // --- Làm phẳng thông tin Category (Mối quan hệ nhiều-một, lấy id + tên danh mục) ---
        if (post.getCategory() != null) {
            response.setCategoryId(post.getCategory().getId());
            response.setCategoryName(post.getCategory().getName());
        }

        return response;
    }

    // ===================================================================
    // CHIỀU VÀO: Request → Entity (tạo mới)
    // ===================================================================

    /**
     * Chuyển đổi từ yêu cầu PostRequest sang thực thể Post để phục vụ tạo mới bài viết.
     * Sử dụng thực thể Proxy (chỉ chứa ID) đối với tác giả (Author) và danh mục (Category)
     * giúp JPA có thể thiết lập khóa ngoại tương ứng một cách tối ưu.
     *
     * @param request dữ liệu tiêu đề, nội dung, trạng thái bài viết từ phía Client
     * @param authorId mã định danh của admin đang thực hiện tạo bài viết (lấy từ thông tin đăng nhập bảo mật)
     * @return thực thể bài viết (Post) sẵn sàng để lưu trữ, hoặc null nếu request là null
     */
    public static Post toEntity(PostRequest request, Long authorId) {
        if (request == null)
            return null;

        Post post = new Post();
        post.setTitle(request.getTitle()); // Thiết lập tiêu đề bài viết
        post.setSlug(request.getSlug()); // Thiết lập slug bài viết
        post.setContent(request.getContent()); // Thiết lập nội dung bài viết
        post.setPublished(request.isPublished()); // Thiết lập trạng thái xuất bản

        // Thiết lập thực thể Proxy cho tác giả chỉ với ID để JPA tự động liên kết khóa ngoại author_id
        User author = new User();
        author.setId(authorId);
        post.setAuthor(author);

        // Thiết lập thực thể Proxy cho danh mục chỉ với ID để JPA tự động liên kết khóa ngoại category_id
        if (request.getCategoryId() != null) {
            Category category = new Category();
            category.setId(request.getCategoryId());
            post.setCategory(category);
        }

        return post;
    }

    // ===================================================================
    // CẬP NHẬT: Request → Entity đã có
    // ===================================================================

    /**
     * Cập nhật các trường thông tin của thực thể Post hiện có bằng dữ liệu từ PostRequest.
     * ⚠️ Lưu ý: Tác giả gốc (Author) của bài viết được giữ nguyên và không thay đổi.
     *
     * @param post thực thể bài viết đã được tải lên từ cơ sở dữ liệu cần cập nhật
     * @param request dữ liệu chỉnh sửa mới từ phía Client
     */
    public static void updateEntity(Post post, PostRequest request) {
        post.setTitle(request.getTitle()); // Cập nhật tiêu đề mới
        post.setSlug(request.getSlug()); // Cập nhật slug mới
        post.setContent(request.getContent()); // Cập nhật nội dung mới
        post.setPublished(request.isPublished()); // Cập nhật trạng thái xuất bản mới

        // Cập nhật lại danh mục bài viết nếu có cung cấp thông tin ID danh mục mới
        if (request.getCategoryId() != null) {
            Category category = new Category();
            category.setId(request.getCategoryId());
            post.setCategory(category);
        }

        // KHÔNG thay đổi thông tin tác giả gốc (author)
    }
}
