package com.example.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Cấu hình cấu trúc MVC bổ sung (WebConfig).
 * <p>
 * Lớp này hiện thực giao diện {@link WebMvcConfigurer} dùng để tùy biến các cấu hình Spring MVC.
 * Hiện tại, các cấu hình về CORS và phân quyền bảo mật (Interceptors) đã được chuyển giao hoàn toàn cho
 * {@link SecurityConfig} đảm nhận thông qua chuỗi bộ lọc {@link org.springframework.security.web.SecurityFilterChain}.
 * Lớp này được giữ lại nhằm phục vụ cho các cấu hình Web MVC nâng cao trong tương lai (như Resource Handlers, Formatters,...).
 * </p>
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {
    // CORS đã chuyển sang SecurityConfig → không cần ở đây nữa
    // Interceptor đã thay bằng SecurityFilterChain → không cần ở đây nữa
}
