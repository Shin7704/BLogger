
package com.example.config;
import com.example.entity.User;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;


@Component
public class AdminInterceptor implements HandlerInterceptor {



    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) throws Exception {


        HttpSession session = request.getSession(false);

        if (session != null) {
            User user = (User) session.getAttribute("loggedInUser");
            if (user != null && user.isAdmin()) {
                return true;
            }
        }



        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");


        response.getWriter().write(
                "{\"error\": \"Unauthorized\", \"message\": \"Bạn cần đăng nhập với quyền Admin\"}"
        );
        return false;
    }
}

