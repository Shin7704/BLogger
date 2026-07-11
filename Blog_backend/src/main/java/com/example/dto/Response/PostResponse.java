package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;


/**
 * Phản hồi chi tiết bài viết (PostResponse).
 * <p>
 * Lớp này làm DTO để truyền tải thông tin đầy đủ của bài viết về phía Client.
 * Các thông tin quan hệ phức tạp như tác giả (User) và danh mục (Category) đã được
 * làm phẳng thành các trường dữ liệu nguyên thủy (ID và tên) nhằm tối ưu hiệu năng truyền tải.
 * </p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PostResponse {

    /**
     * Mã định danh (ID) duy nhất của bài viết.
     */
    private Long id;                  

    /**
     * Tiêu đề bài viết.
     */
    private String title;            

    /**
     * Đường dẫn thân thiện (Slug) của bài viết dùng trên URL.
     */
    private String slug;              

    /**
     * Nội dung chi tiết của bài viết (dạng văn bản, HTML hoặc Markdown).
     */
    private String content;           

    /**
     * Trạng thái đăng bài viết.
     * <p>
     * Nhận giá trị {@code true} nếu đã đăng công khai, hoặc {@code false} nếu đang là bản nháp.
     * </p>
     */
    private boolean published;        

    /**
     * Mã định danh (ID) của tác giả viết bài viết này.
     */
    private Long authorId;           

    /**
     * Tên đăng nhập (username) của tác giả viết bài.
     */
    private String authorName;       

    /**
     * Mã định danh (ID) của danh mục mà bài viết thuộc về.
     */
    private Long categoryId;         

    /**
     * Tên của danh mục bài viết.
     */
    private String categoryName;     

    /**
     * Thời điểm bài viết được khởi tạo thành công trên hệ thống.
     */
    private LocalDateTime createdAt;  
}
