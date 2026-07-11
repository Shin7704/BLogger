package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Lớp khởi chạy ứng dụng Spring Boot cho hệ thống Blog.
 * <p>
 * Lớp này chịu trách nhiệm cấu hình tự động và khởi động toàn bộ ngữ cảnh (ApplicationContext) của Spring Boot.
 * </p>
 */
@SpringBootApplication
public class BlogApplication {

	/**
	 * Phương thức khởi chạy chính của ứng dụng Java.
	 *
	 * @param args các tham số dòng lệnh được truyền vào khi chạy ứng dụng
	 */
	public static void main(String[] args) {
		SpringApplication.run(BlogApplication.class, args);
	}

}
