package com.example.mapper;

import com.example.dto.request.CategoryRequest;
import com.example.dto.response.CategoryResponse;
import com.example.entity.Category;

/**
 * Lớp ánh xạ (Mapper) để chuyển đổi giữa thực thể Category và các đối tượng DTO (Request/Response).
 * Hỗ trợ đóng gói dữ liệu truyền tải giữa các tầng trong ứng dụng.
 */
public class CategoryMapper {

    /**
     * Khởi tạo private để ngăn việc tạo thực thể của lớp tiện ích (Utility Class).
     */
    private CategoryMapper() {
    }

    // ===================================================================
    // CHIỀU RA: Entity → Response
    // ===================================================================

    /**
     * Chuyển đổi từ thực thể Category sang đối tượng CategoryResponse.
     * Ánh xạ trực tiếp các trường dữ liệu do Category không chứa các mối quan hệ phức tạp.
     *
     * @param category thực thể danh mục đầu vào
     * @return đối tượng CategoryResponse chứa thông tin phản hồi cho Client, hoặc null nếu đầu vào là null
     */
    public static CategoryResponse toResponse(Category category) {
        if (category == null)
            return null;

        CategoryResponse response = new CategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        response.setSlug(category.getSlug());
        response.setCreatedAt(category.getCreatedAt());
        return response;
    }

    // ===================================================================
    // CHIỀU VÀO: Request → Entity (tạo mới)
    // ===================================================================

    /**
     * Chuyển đổi từ yêu cầu CategoryRequest sang thực thể Category để chuẩn bị lưu mới.
     *
     * @param request yêu cầu chứa dữ liệu danh mục từ Client
     * @return thực thể Category mới thiết lập thông tin từ request, hoặc null nếu đầu vào là null
     */
    public static Category toEntity(CategoryRequest request) {
        if (request == null)
            return null;

        Category category = new Category();
        category.setName(request.getName()); // Thiết lập tên danh mục từ React gửi lên
        category.setSlug(request.getSlug()); // Thiết lập slug từ React gửi lên
        return category;
    }

    // ===================================================================
    // CẬP NHẬT: Request → Entity đã có
    // ===================================================================

    /**
     * Cập nhật các trường dữ liệu của thực thể Category hiện tại dựa trên thông tin từ CategoryRequest.
     *
     * @param category thực thể danh mục cần cập nhật
     * @param request dữ liệu cập nhật mới từ Client
     */
    public static void updateEntity(Category category, CategoryRequest request) {
        category.setName(request.getName()); // Cập nhật tên danh mục
        category.setSlug(request.getSlug()); // Cập nhật slug danh mục
    }
}
