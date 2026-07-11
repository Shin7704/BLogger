/**
 * Cấu hình base URL của API Backend.
 * Trong môi trường local, Spring Boot chạy ở cổng 8080.
 */
const BASE_URL = "http://localhost:8080/api";

/**
 * Hàm trợ giúp (helper) dùng chung để tự động thực hiện các cuộc gọi HTTP Request đến Backend.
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
 * Đối tượng API chứa toàn bộ các hàm gọi endpoint quản trị dành cho Admin.
 */
export const api = {
    // 1. Nhóm API Xác thực (Authentication)
    auth: {
        /**
         * Đăng nhập hệ thống bằng tài khoản và mật khẩu.
         * Server sẽ trả về thông tin User và lưu Session Cookie ở client.
         */
        login: (username, password) =>
            request("/auth/login", { method: "POST", body: { username, password } }),
        
        /**
         * Đăng xuất hệ thống, server sẽ hủy Session hiện tại.
         */
        logout: () =>
            request("/auth/logout", { method: "POST" }),
        
         /**
         * Lấy thông tin tài khoản đang đăng nhập hiện tại từ Session.
         */
        me: () =>
            request("/auth/me")
    },

    // 2. Nhóm API Thống kê Dashboard
    dashboard: {
        /**
         * Lấy các số liệu thống kê tổng hợp (tổng số bài viết, người dùng, bình luận, phản hồi).
         */
        getStats: () => request("/blog/admin/dashboard")
    },

    // 3. Nhóm API Quản lý Người dùng (User Management)
    users: {
        /** Lấy danh sách tất cả người dùng trong hệ thống */
        getAll: () => request("/blog/admin/users"),
        /** Lấy chi tiết thông tin một người dùng theo ID */
        getById: (id) => request(`/blog/admin/users/${id}`),
        /** Tạo mới một tài khoản người dùng */
        create: (userData) => request("/blog/admin/users", { method: "POST", body: userData }),
        /** Cập nhật thông tin tài khoản người dùng (username, email, password, vai trò admin) */
        update: (id, userData) => request(`/blog/admin/users/${id}`, { method: "PUT", body: userData }),
        /** Xóa tài khoản người dùng theo ID */
        delete: (id) => request(`/blog/admin/users/${id}`, { method: "DELETE" })
    },

    // 4. Nhóm API Quản lý Bài viết (Post Management)
    posts: {
        /** Lấy danh sách tất cả bài viết (bao gồm cả nháp và công khai) */
        getAll: () => request("/blog/admin/posts"),
        /** Lấy chi tiết thông tin một bài viết theo ID */
        getById: (id) => request(`/blog/admin/posts/${id}`),
        /** Tạo mới một bài viết mới (gán mặc định tác giả là Admin đăng nhập) */
        create: (postData) => request("/blog/admin/posts", { method: "POST", body: postData }),
        /** Chỉnh sửa nội dung, danh mục hoặc trạng thái xuất bản của bài viết */
        update: (id, postData) => request(`/blog/admin/posts/${id}`, { method: "PUT", body: postData }),
        /** Xóa bài viết khỏi hệ thống */
        delete: (id) => request(`/blog/admin/posts/${id}`, { method: "DELETE" })
    },

    // 5. Nhóm API Quản lý Danh mục (Category Management)
    categories: {
        /** Lấy danh sách tất cả danh mục bài viết */
        getAll: () => request("/blog/admin/categories"),
        /** Lấy chi tiết một danh mục theo ID */
        getById: (id) => request(`/blog/admin/categories/${id}`),
        /** Tạo mới một danh mục bài viết */
        create: (catData) => request("/blog/admin/categories", { method: "POST", body: catData }),
        /** Cập nhật tên hoặc slug của danh mục */
        update: (id, catData) => request(`/blog/admin/categories/${id}`, { method: "PUT", body: catData }),
        /** Xóa danh mục bài viết theo ID */
        delete: (id) => request(`/blog/admin/categories/${id}`, { method: "DELETE" })
    },

    // 6. Nhóm API Quản lý Bình luận (Comment Management)
    comments: {
        /** Lấy danh sách tất cả bình luận của độc giả để kiểm duyệt */
        getAll: () => request("/blog/admin/comments"),
        /** Xóa bình luận không hợp lệ hoặc spam */
        delete: (id) => request(`/blog/admin/comments/${id}`, { method: "DELETE" })
    },

    // 7. Nhóm API Quản lý Đóng góp/Ý kiến (Feedback Management)
    feedbacks: {
        /** Lấy danh sách tất cả ý kiến đóng góp, liên hệ từ độc giả */
        getAll: () => request("/blog/admin/feedbacks"),
        /** Xóa phản hồi sau khi đã xử lý */
        delete: (id) => request(`/blog/admin/feedbacks/${id}`, { method: "DELETE" })
    }
};
