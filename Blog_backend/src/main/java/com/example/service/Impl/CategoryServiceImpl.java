package com.example.service.impl;

import com.example.dto.request.CategoryRequest;
import com.example.dto.response.CategoryResponse;
import com.example.entity.Category;
import com.example.exception.ResourceNotFoundException;
import com.example.mapper.CategoryMapper;
import com.example.repository.CategoryRepo;
import com.example.service.CategoryService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Lớp triển khai các dịch vụ quản lý danh mục (CategoryServiceImpl).
 * Thực hiện các nghiệp vụ CRUD danh mục, chuyển đổi dữ liệu thông qua Mapper
 * và giao tiếp với cơ sở dữ liệu qua Repository.
 */
@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepo categoryRepo;

    /**
     * Khởi tạo Service với Repository được tự động inject bởi Spring.
     *
     * @param categoryRepo Repository thao tác cơ sở dữ liệu của Category
     */
    public CategoryServiceImpl(CategoryRepo categoryRepo) {
        this.categoryRepo = categoryRepo;
    }

    /**
     * Lấy toàn bộ danh mục hiện có.
     * Thực hiện truy vấn danh sách từ CSDL, sau đó ánh xạ từng phần tử
     * từ Entity sang DTO Response trước khi trả về.
     *
     * @return Danh sách các DTO chứa thông tin danh mục
     */
    @Override
    public List<CategoryResponse> findAll() {
        // Truy vấn toàn bộ danh mục từ database
        return categoryRepo.findAll()
                .stream()
                // Ánh xạ từ Category Entity sang CategoryResponse DTO
                .map(CategoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Tìm danh mục theo ID.
     * Thực hiện truy vấn theo ID, nếu không tìm thấy sẽ ném ra ngoại lệ.
     *
     * @param id Mã định danh của danh mục
     * @return DTO chứa thông tin danh mục
     * @throws ResourceNotFoundException Nếu không tìm thấy danh mục tương ứng
     */
    @Override
    public CategoryResponse findById(Long id) {
        // Tìm kiếm thực thể danh mục trong CSDL theo ID, ném lỗi nếu không tồn tại
        Category category = categoryRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Danh mục không tồn tại: " + id));
        // Ánh xạ sang DTO và trả về kết quả
        return CategoryMapper.toResponse(category);
    }

    /**
     * Tạo mới danh mục.
     * Chuyển đổi dữ liệu từ DTO Request thành Entity, lưu vào database,
     * sau đó chuyển đổi kết quả ngược lại thành DTO Response.
     *
     * @param request DTO chứa thông tin danh mục cần tạo mới
     * @return DTO chứa thông tin danh mục đã được lưu thành công
     */
    @Override
    public CategoryResponse create(CategoryRequest request) {
        // Ánh xạ DTO Request đầu vào thành Entity
        Category category = CategoryMapper.toEntity(request);
        // Thực hiện lưu trữ thông tin thực thể vào cơ sở dữ liệu (tác vụ Create)
        Category saved = categoryRepo.save(category);
        // Trả về DTO Response được chuyển đổi từ thực thể đã lưu
        return CategoryMapper.toResponse(saved);
    }

    /**
     * Cập nhật danh mục theo ID.
     * Tìm thực thể hiện tại trong CSDL, cập nhật các trường thông tin thay đổi,
     * thực hiện lưu lại và trả về kết quả dưới dạng DTO.
     *
     * @param id      Mã định danh danh mục cần cập nhật
     * @param request DTO chứa thông tin thay đổi
     * @return DTO chứa thông tin danh mục sau khi cập nhật thành công
     * @throws ResourceNotFoundException Nếu không tìm thấy danh mục cần cập nhật
     */
    @Override
    public CategoryResponse update(Long id, CategoryRequest request) {
        // Tìm thực thể danh mục cần sửa, đảm bảo thực thể tồn tại trước khi cập nhật
        Category category = categoryRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Danh mục không tồn tại: " + id));
        // Cập nhật các trường thông tin từ request vào thực thể category hiện có
        CategoryMapper.updateEntity(category, request);
        // Lưu thực thể đã chỉnh sửa xuống cơ sở dữ liệu (tác vụ Update)
        Category saved = categoryRepo.save(category);
        // Chuyển đổi sang DTO response để trả về cho Client
        return CategoryMapper.toResponse(saved);
    }

    /**
     * Xóa danh mục theo ID.
     *
     * @param id Mã định danh danh mục cần xóa
     */
    @Override
    public void deleteById(Long id) {
        // Thực hiện xóa thực thể khỏi cơ sở dữ liệu theo mã định danh (tác vụ Delete)
        categoryRepo.deleteById(id);
    }

    /**
     * Thống kê tổng số lượng danh mục hiện có.
     *
     * @return Tổng số lượng danh mục
     */
    @Override
    public long countAll() {
        // Sử dụng phương thức đếm số dòng trong bảng tương ứng từ CSDL
        return categoryRepo.count();
    }
}
