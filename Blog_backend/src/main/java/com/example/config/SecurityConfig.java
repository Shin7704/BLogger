
package com.example.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.List;


@Configuration
@EnableWebSecurity
public class SecurityConfig {

    /**
     * Định nghĩa chuỗi bộ lọc bảo mật (SecurityFilterChain) để kiểm tra các yêu cầu HTTP gửi đến ứng dụng.
     *
     * @param http đối tượng {@link HttpSecurity} dùng để thiết lập các thuộc tính bảo mật
     * @return chuỗi bộ lọc bảo mật đã được xây dựng hoàn chỉnh
     * @throws Exception nếu xảy ra lỗi trong quá trình cấu hình
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http

                /*
                 * Tắt CSRF.
                 *
                 * Thường dùng cho REST API vì frontend và backend
                 * giao tiếp bằng JSON thay vì Form.
                 */
                .csrf(csrf -> csrf.disable())

                /*
                 * Bật CORS và sử dụng cấu hình bên dưới.
                 */
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                /*
                 * Cấu hình phân quyền cho các URL.
                 */
                .authorizeHttpRequests(auth -> auth

                        /*
                         * API đăng nhập, đăng ký...
                         *
                         * Không cần đăng nhập.
                         */
                        .requestMatchers("/api/auth/**").permitAll()

                        /*
                         * Chỉ ADMIN mới được truy cập.
                         *
                         * hasRole("ADMIN")
                         * tương đương ROLE_ADMIN
                         */
                        .requestMatchers("/api/blog/admin/**").hasRole("ADMIN")

                        /*
                         * Chỉ cần đã đăng nhập.
                         *
                         * ROLE_USER hoặc ROLE_ADMIN đều truy cập được.
                         */
                        .requestMatchers("/api/blog/user/**").authenticated()

                        /*
                         * API public.
                         *
                         * Ai cũng xem được.
                         */
                        .requestMatchers("/api/blog/**").permitAll()

                        /*
                         * Các request còn lại
                         * đều yêu cầu đăng nhập.
                         */
                        .anyRequest().authenticated()
                )

                /*
                 * Xử lý các lỗi của Spring Security.
                 */
                .exceptionHandling(ex -> ex

                        /*
                         * authenticationEntryPoint
                         *
                         * Được gọi khi:
                         * Chưa đăng nhập nhưng truy cập API yêu cầu Authentication.
                         *
                         * Trả về HTTP 401.
                         */
                        .authenticationEntryPoint((request, response, authException) -> {

                            response.setStatus(401);

                            response.setContentType("application/json");

                            response.setCharacterEncoding("UTF-8");

                            response.getWriter().write(
                                    "{\"status\":401,"
                                            + "\"error\":\"Unauthorized\","
                                            + "\"message\":\"Ban can dang nhap\"}"
                            );
                        })

                        /*
                         * accessDeniedHandler
                         *
                         * Được gọi khi:
                         * Đã đăng nhập
                         * nhưng không đủ quyền.
                         *
                         * Ví dụ:
                         *
                         * USER truy cập API ADMIN.
                         *
                         * Trả về HTTP 403.
                         */
                        .accessDeniedHandler((request, response, accessDeniedException) -> {

                            response.setStatus(403);

                            response.setContentType("application/json");

                            response.setCharacterEncoding("UTF-8");

                            response.getWriter().write(
                                    "{\"status\":403,"
                                            + "\"error\":\"Forbidden\","
                                            + "\"message\":\"Ban khong co quyen truy cap\"}"
                            );
                        })
                )

                /*
                 * Cấu hình Session.
                 */
                .sessionManagement(session -> session

                        /*
                         * maximumSessions(1)
                         *
                         * Mỗi tài khoản chỉ được đăng nhập
                         * trên 1 Session.
                         *
                         * Nếu đăng nhập ở thiết bị khác,
                         * Session cũ sẽ bị thay thế.
                         */
                        .maximumSessions(1)
                );

        /*
         * Hoàn thành cấu hình Security
         * và trả về SecurityFilterChain.
         */
        return http.build();
    }

    /**
     * Cấu hình Trình quản lý Xác thực (AuthenticationManager).
     * <p>
     * Đối tượng này được dùng để kích hoạt luồng xác thực thông tin đăng nhập (username và password)
     * thông qua cấu hình mặc định của Spring Security.
     * </p>
     *
     * @param config đối tượng cấu hình xác thực {@link AuthenticationConfiguration} của Spring Security
     * @return đối tượng {@link AuthenticationManager} được quản lý bởi Spring container
     * @throws Exception nếu xảy ra lỗi khi khởi tạo trình quản lý xác thực
     */
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {

        return config.getAuthenticationManager();
    }

    /**
     * Cấu hình chia sẻ tài nguyên nguồn gốc chéo (CORS - Cross-Origin Resource Sharing).
     * <p>
     * Phương thức này định nghĩa nguồn gốc (Origins), phương thức HTTP (Methods) và các tiêu đề (Headers)
     * được phép truy cập tài nguyên từ bên ngoài vào Backend. 
     * Đặc biệt, thuộc tính {@code AllowCredentials} được thiết lập là {@code true} để cho phép truyền tải
     * cookie và thông tin session giữa frontend và backend.
     * </p>
     *
     * @return đối tượng {@link CorsConfigurationSource} chứa cấu hình CORS cho toàn bộ ứng dụng
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        /*
         * Danh sách Frontend được phép gọi API.
         */
        config.setAllowedOrigins(List.of(
                "http://localhost:3000",
                "http://localhost:5173",
                "http://localhost:5174"
        ));

        /*
         * Các HTTP Method được phép.
         */
        config.setAllowedMethods(List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE"
        ));

        /*
         * Cho phép tất cả Header.
         */
        config.setAllowedHeaders(List.of("*"));

        /*
         * Cho phép gửi Cookie và Session.
         *
         * Nếu dùng Session Login
         * thì bắt buộc phải bật.
         */
        config.setAllowCredentials(true);

        /*
         * Áp dụng cấu hình CORS
         * cho tất cả API bắt đầu bằng /api/
         */
        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/api/**", config);

        return source;
    }
}
