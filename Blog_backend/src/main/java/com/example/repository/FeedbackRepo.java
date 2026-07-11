package com.example.repository;

import com.example.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Kho lưu trữ (Repository) cho thực thể Feedback.
 * Cung cấp các phương thức thao tác với bảng dữ liệu feedbacks trong cơ sở dữ liệu.
 */
@Repository
public interface FeedbackRepo extends JpaRepository<Feedback, Long> {
}
