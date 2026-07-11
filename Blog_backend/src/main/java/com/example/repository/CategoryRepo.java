package com.example.repository;

import com.example.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Kho lưu trữ (Repository) cho thực thể Category.
 * Cung cấp các phương thức thao tác với bảng dữ liệu categories trong cơ sở dữ liệu.
 */
public interface CategoryRepo extends JpaRepository<Category, Long> {

    /**
     * Tìm kiếm danh mục theo đường dẫn thân thiện (slug).
     * Dùng để định vị danh mục trên URL.
     *
     * @param slug đường dẫn thân thiện của danh mục
     * @return một Optional chứa danh mục nếu tìm thấy, hoặc Optional rỗng nếu không tìm thấy
     */
    Optional<Category> findBySlug(String slug);
}
