package com.example.service;

import com.example.dto.request.CategoryRequest;
import com.example.dto.response.CategoryResponse;

import java.util.List;

/**
 * Interface cung cấp các dịch vụ quản lý danh mục (Category).
 * Định nghĩa các thao tác CRUD cơ bản và các tác vụ thống kê liên quan đến danh mục bài viết.
 */
public interface CategoryService {

    /**
     * Lấy danh sách tất cả các danh mục trong hệ thống.
     *
     * @return Danh sách chứa thông tin của các danh mục {@link CategoryResponse}
     */
    List<CategoryResponse> findAll();

    /**
     * Tìm kiếm thông tin chi tiết của một danh mục theo mã định danh (ID).
     *
     * @param id Mã định danh của danh mục cần tìm
     * @return Đối tượng chứa thông tin danh mục {@link CategoryResponse}
     */
    CategoryResponse findById(Long id);

    /**
     * Tạo mới một danh mục dựa trên dữ liệu yêu cầu từ người dùng.
     *
     * @param request Đối tượng chứa thông tin tạo mới danh mục {@link CategoryRequest}
     * @return Thông tin danh mục sau khi được lưu vào cơ sở dữ liệu {@link CategoryResponse}
     */
    CategoryResponse create(CategoryRequest request);

    /**
     * Cập nhật thông tin của một danh mục đã tồn tại trong hệ thống.
     *
     * @param id      Mã định danh của danh mục cần cập nhật
     * @param request Đối tượng chứa thông tin cập nhật danh mục {@link CategoryRequest}
     * @return Thông tin danh mục sau khi cập nhật thành công {@link CategoryResponse}
     */
    CategoryResponse update(Long id, CategoryRequest request);

    /**
     * Xóa danh mục khỏi hệ thống theo mã định danh (ID).
     *
     * @param id Mã định danh của danh mục cần xóa
     */
    void deleteById(Long id);

    /**
     * Đếm tổng số lượng danh mục hiện có trong hệ thống.
     *
     * @return Tổng số lượng danh mục (kiểu long)
     */
    long countAll();
}
