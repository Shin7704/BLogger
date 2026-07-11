

/**
 * Cấu hình base URL của API Backend.
 * Trong môi trường local, Spring Boot chạy ở cổng 8080.
 */
const BASE_URL = "http://localhost:8080/api";

/**
 * Hàm trợ giúp (helper) dùng chung để tự động thực hiện các cuộc gọi HTTP Request đến Backend cho phía User.
 * Tự động chuyển đổi body thành chuỗi JSON, thêm header Content-Type và đặc biệt là đính kèm Session Cookie.
 * 
 * @param {string} path - Đường dẫn API tương đối (ví dụ: '/auth/login')
 * @param {Object} options - Cấu hình request (method, headers, body, v.v.)
 * @returns {Promise<any>} Dữ liệu trả về từ API (JSON object hoặc plain text)
 * @throws {Error} Lỗi xảy ra khi response.ok = false (mã HTTP lỗi từ server)
 */
async function request(path, options = {}) {
    const url = `${BASE_URL}${path}`;

    // Bắt buộc đính kèm credentials để tự động gửi/nhận cookie JSESSIONID cho việc quản lý Session
    options.credentials = "include";

    // Nếu có body và là Object thì chuyển thành chuỗi JSON và thêm Header Content-Type
    if (options.body && typeof options.body === "object") {
        options.body = JSON.stringify(options.body);
        options.headers = {
            "Content-Type": "application/json",
            ...options.headers
        };
    }

    const response = await fetch(url, options);

    // Xử lý lỗi nếu HTTP Status không thành công (không nằm trong khoảng 200-299)
    if (!response.ok) {
        let errorData = {};
        try {
            errorData = await response.json();
        } catch (e) { }
        const error = new Error(errorData.message || "Đã xảy ra lỗi khi gọi API");
        error.status = response.status;
        error.data = errorData;
        throw error;
    }

    // Kiểm tra định dạng dữ liệu trả về để parse tương ứng (JSON hoặc Text)
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        return await response.json();
    }
    return await response.text();
}

/**
 * Đối tượng API chứa toàn bộ các hàm gọi endpoint công khai (Public) và riêng tư của người dùng thường (User).
 */
export const userApi = {

    // ═══════════════════════════════════════════════════════════
    // 1. Nhóm API Xác thực (Authentication)
    // ═══════════════════════════════════════════════════════════
    auth: {
        /** 
         * POST /api/auth/login
         * Đăng nhập bằng tài khoản và mật khẩu, thiết lập Session.
         */
        login: (username, password) =>
            request("/auth/login", { method: "POST", body: { username, password } }),

        /** 
         * POST /api/auth/register
         * Đăng ký tài khoản mới với các trường: tên tài khoản, mật khẩu, xác nhận mật khẩu, email.
         */
        register: (username, password, comfirmPassword, email) =>
            request("/auth/register", {
                method: "POST",
                body: { username, password, comfirmPassword, email }
            }),

        /** 
         * POST /api/auth/logout
         * Đăng xuất khỏi hệ thống và xóa session hiện tại.
         */
        logout: () =>
            request("/auth/logout", { method: "POST" }),

        /** 
         * GET /api/auth/me
         * Lấy thông tin tài khoản đang đăng nhập hiện tại từ Session.
         */
        me: () =>
            request("/auth/me"),
    },

    // ═══════════════════════════════════════════════════════════
    // 2. Nhóm API Bài viết công khai (Public Posts)
    // ═══════════════════════════════════════════════════════════
    posts: {
        /** 
         * GET /api/blog/posts
         * Lấy danh sách tất cả các bài viết đã được xuất bản (published = true).
         */
        getAll: () =>
            request("/blog/posts"),

        /** 
         * GET /api/blog/posts/{id}
         * Lấy chi tiết thông tin bài viết theo ID (phải là bài đã xuất bản).
         */
        getById: (id) =>
            request(`/blog/posts/${id}`),

        /** 
         * GET /api/blog/posts/slug/{slug}
         * Lấy chi tiết bài viết dựa trên Slug URL (ví dụ: 'huong-dan-spring-boot').
         */
        getBySlug: (slug) =>
            request(`/blog/posts/slug/${slug}`),

        /** 
         * GET /api/blog/posts/search?keyword=...
         * Tìm kiếm các bài viết đã xuất bản theo tiêu đề (không phân biệt hoa thường).
         */
        search: (keyword) =>
            request(`/blog/posts/search?keyword=${encodeURIComponent(keyword)}`),

        /** 
         * GET /api/blog/posts/category/{categoryId}
         * Lọc danh sách bài viết đã xuất bản thuộc về một danh mục cụ thể.
         */
        getByCategory: (categoryId) =>
            request(`/blog/posts/category/${categoryId}`),
    },

    // ═══════════════════════════════════════════════════════════
    // 3. Nhóm API Danh mục bài viết (Public Categories)
    // ═══════════════════════════════════════════════════════════
    categories: {
        /** 
         * GET /api/blog/categories
         * Lấy danh sách toàn bộ danh mục bài viết hiện có để hiển thị bộ lọc.
         */
        getAll: () =>
            request("/blog/categories"),
    },

    // ═══════════════════════════════════════════════════════════
    // 4. Nhóm API Bình luận (Comments)
    // ═══════════════════════════════════════════════════════════
    comments: {
        /** 
         * GET /api/blog/posts/{postId}/comments
         * Lấy danh sách bình luận đã duyệt của một bài viết cụ thể (Public).
         */
        getByPost: (postId) =>
            request(`/blog/posts/${postId}/comments`),

        /** 
         * POST /api/blog/user/comments
         * Gửi bình luận mới cho bài viết (yêu cầu người dùng đã đăng nhập).
         */
        create: (content, postId) =>
            request("/blog/user/comments", {
                method: "POST",
                body: { content, postId }
            }),
    },

    // ═══════════════════════════════════════════════════════════
    // 5. Nhóm API Hồ sơ cá nhân (User Profile)
    // ═══════════════════════════════════════════════════════════
    profile: {
        /** 
         * GET /api/blog/user/profile
         * Lấy thông tin cá nhân chi tiết của người dùng đang đăng nhập.
         */
        get: () =>
            request("/blog/user/profile"),

        /** 
         * PUT /api/blog/user/profile
         * Cập nhật thông tin cá nhân (username, email, mật khẩu mới).
         */
        update: (username, email, password) =>
            request("/blog/user/profile", {
                method: "PUT",
                body: { username, email, password }
            }),
    },

    // ═══════════════════════════════════════════════════════════
    // 6. Nhóm API Phản hồi / Liên hệ (Feedbacks - Public)
    // ═══════════════════════════════════════════════════════════
    feedbacks: {
        /** 
         * POST /api/blog/feedbacks
         * Gửi ý kiến đóng góp, liên hệ từ khách truy cập (bao gồm tên, email, tiêu đề, nội dung).
         */
        submit: (name, email, subject, content) =>
            request("/blog/feedbacks", {
                method: "POST",
                body: { name, email, subject, content }
            }),
    },
};

