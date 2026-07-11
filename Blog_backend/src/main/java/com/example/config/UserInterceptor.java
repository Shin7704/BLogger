
package com.example.config;

// Entity User được lưu trong Session sau khi đăng nhập
import com.example.entity.User;

// Các class làm việc với Request, Response và Session
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

// Đăng ký class thành Bean của Spring
import org.springframework.stereotype.Component;

// Interface dùng để tạo Interceptor
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * Bộ chặn quyền người dùng thông thường (UserInterceptor).
 * <p>
 * Bộ chặn này thực hiện kiểm tra bảo mật ở mức ứng dụng (Interceptors) trước khi các yêu cầu (requests)
 * được chuyển đến Controller xử lý.
 * </p>
 * <p>
 * Nhiệm vụ chính:
 * <ul>
 *   <li>Chặn và kiểm tra thông tin đăng nhập của người dùng trong {@link HttpSession}.</li>
 *   <li>Không kiểm tra quyền quản trị (Admin), chỉ kiểm tra trạng thái đã đăng nhập (User khác null).</li>
 *   <li>Nếu người dùng chưa đăng nhập, trả về mã lỗi HTTP 401 Unauthorized kèm thông báo lỗi dạng JSON.</li>
 * </ul>
 * </p>
 */
@Component
public class UserInterceptor implements HandlerInterceptor {

    /**
     * Phương thức tiền xử lý (pre-handle) được gọi trước khi yêu cầu được chuyển tiếp tới Controller.
     *
     * @param request  đối tượng {@link HttpServletRequest} chứa thông tin yêu cầu từ client
     * @param response đối tượng {@link HttpServletResponse} dùng để gửi phản hồi lỗi nếu chưa đăng nhập
     * @param handler  đối tượng handler sẽ xử lý yêu cầu (thường là một HandlerMethod)
     * @return {@code true} nếu người dùng đã đăng nhập thành công và được phép đi tiếp; {@code false} nếu yêu cầu bị chặn
     * @throws Exception nếu xảy ra lỗi trong quá trình xử lý
     */
    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) throws Exception {

        /*
         * Lấy Session hiện tại.
         *
         * getSession(false):
         * - Có Session -> trả về Session.
         * - Chưa có Session -> trả về null.
         * - Không tạo Session mới.
         */
        HttpSession session = request.getSession(false);

        /*
         * Kiểm tra Session có tồn tại không.
         */
        if (session != null) {

            /*
             * Lấy User đã lưu khi đăng nhập.
             *
             * Ví dụ:
             *
             * session.setAttribute("loggedInUser", user);
             */
            User user = (User) session.getAttribute("loggedInUser");

            /*
             * Nếu User khác null
             * => Người dùng đã đăng nhập.
             */
            if (user != null) {

                // Cho phép request đi tiếp vào Controller
                return true;
            }
        }

        /*
         * Nếu chạy tới đây nghĩa là:
         *
         * - Không có Session
         * HOẶC
         * - Chưa đăng nhập
         */

        // Trả về mã lỗi HTTP 401 Unauthorized
        response.setStatus(401);

        // Dữ liệu trả về là JSON
        response.setContentType("application/json");

        // Sử dụng UTF-8 để không bị lỗi tiếng Việt
        response.setCharacterEncoding("UTF-8");

        /*
         * Trả thông báo lỗi cho Client.
         *
         * Client sẽ nhận:
         *
         * {
         *   "error": "Unauthorized",
         *   "message": "Bạn cần đăng nhập"
         * }
         */
        response.getWriter().write(
                "{\"error\": \"Unauthorized\", \"message\": \"Bạn cần đăng nhập\"}"
        );

        /*
         * return false
         *
         * Dừng request tại Interceptor.
         *
         * Controller sẽ không được gọi.
         * Service sẽ không chạy.
         * Database sẽ không được truy cập.
         */
        return false;
    }
}

