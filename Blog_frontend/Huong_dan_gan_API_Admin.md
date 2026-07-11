# Hướng dẫn Tích hợp API vào Trang Admin (React Frontend)

Tài liệu này hướng dẫn chi tiết các bước để gán các API từ Spring Boot Backend vào trang Admin của React Frontend trong thư mục `Blog_frontend`.

---

## 📋 Mục lục
1. [Lưu ý quan trọng về xác thực (Session & Cookie)](#1-lưu-y-quan-trọng-về-xác-thực-session--cookie)
2. [Cấu hình CORS ở Backend](#2-cấu-hình-cors-ở-backend)
3. [Hiển thị trang Admin trong ứng dụng](#3-hiển-thị-trang-admin-trong-ứng-dụng)
4. [Tạo Helper gọi API (`api.js`)](#4-tạo-helper-gọi-api-apijs)
5. [Cập nhật các Component để gán API](#5-cập-nhật-các-component-để-gán-api)
   - [5.1 Thay đổi logic trong `Admin.jsx`](#51-thay-đổi-logic-trong-adminjsx)
   - [5.2 Cấu hình form Bài viết (`PostForm.jsx`)](#52-cấu-hình-form-bài-viết-postformjsx)
   - [5.3 Cấu hình form Người dùng (`UserFormModal.jsx`)](#53-cấu-hình-form-người-dùng-userformmodaljsx)

---

## 1. Lưu ý quan trọng về xác thực (Session & Cookie)

Dự án Blog sử dụng cơ chế xác thực **Session-based Authentication (Cookie `JSESSIONID`)**.
* Khi gọi API đăng nhập thành công, trình duyệt sẽ tự động nhận và lưu trữ Cookie này.
* Trong các request tiếp theo tới API, trình duyệt **phải tự động đính kèm Cookie này** để backend biết người dùng hiện tại là ai và có quyền gì.
* **Quy tắc React Fetch**: Để trình duyệt tự động gửi cookie cross-origin, khi gọi `fetch` bạn **bắt buộc** phải thêm option:
  ```javascript
  credentials: "include"
  ```
  *(Nếu không có, bạn sẽ luôn nhận về lỗi `401 Unauthorized` hoặc `403 Forbidden` khi truy cập trang Admin).*

---

## 2. Cấu hình CORS ở Backend

Spring Boot Backend cần được cho phép nhận yêu cầu kèm thông tin xác thực (Credentials) từ Frontend (`http://localhost:5173`). 
Cấu hình này đã được tạo sẵn trong lớp [SecurityConfig.java](file:///c:/Users/laphu/OneDrive/Desktop/LTUDM/DOAN/Blog_backend/src/main/java/com/example/config/SecurityConfig.java):

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of(
            "http://localhost:3000",
            "http://localhost:5173" // Đã cho phép cổng mặc định của Vite React
    ));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true); // Bắt buộc true để nhận JSESSIONID cookie
    // ...
}
```

---

## 3. Hiển thị trang Admin trong ứng dụng

Hiện tại file [App.jsx](file:///c:/Users/laphu/OneDrive/Desktop/LTUDM/DOAN/Blog_frontend/Blog_frontend/src/App.jsx) của bạn chưa hiển thị trang Admin. Hãy cập nhật file này để render component `Admin` đầu tiên:

```jsx
import React from 'react';
import Admin from './component/Admin/Admin';

function App() {
  return <Admin />;
}

export default App;
```

---

## 4. Tạo Helper gọi API (`api.js`)

Hãy tạo một file helper để quản trị tất cả các lệnh gọi API. Tạo file `api.js` tại đường dẫn:
`Blog_frontend/Blog_frontend/src/component/Admin/BlogAdmin/api.js`

Dưới đây là mã nguồn đầy đủ sử dụng hàm `fetch` có sẵn của JavaScript:

```javascript
const BASE_URL = "http://localhost:8080/api";

// Hàm helper dùng chung để tự động xử lý request và gửi kèm Session Cookie
async function request(path, options = {}) {
    const url = `${BASE_URL}${path}`;
    
    // Bắt buộc đính kèm credentials để gửi/nhận cookie JSESSIONID
    options.credentials = "include";
    
    if (options.body && typeof options.body === "object") {
        options.body = JSON.stringify(options.body);
        options.headers = {
            "Content-Type": "application/json",
            ...options.headers
        };
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        let errorData = {};
        try {
            errorData = await response.json();
        } catch (e) {}
        const error = new Error(errorData.message || "Đã xảy ra lỗi khi gọi API");
        error.status = response.status;
        error.data = errorData;
        throw error;
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        return await response.json();
    }
    return await response.text();
}

export const api = {
    // 1. Authentication API
    auth: {
        login: (username, password) => 
            request("/auth/login", { method: "POST", body: { username, password } }),
        logout: () => 
            request("/auth/logout", { method: "POST" }),
        me: () => 
            request("/auth/me")
    },

    // 2. Dashboard API
    dashboard: {
        getStats: () => request("/admin/dashboard")
    },

    // 3. User Management API
    users: {
        getAll: () => request("/admin/users"),
        getById: (id) => request(`/admin/users/${id}`),
        create: (userData) => request("/admin/users", { method: "POST", body: userData }),
        update: (id, userData) => request(`/admin/users/${id}`, { method: "PUT", body: userData }),
        delete: (id) => request(`/admin/users/${id}`, { method: "DELETE" })
    },

    // 4. Post Management API
    posts: {
        getAll: () => request("/admin/posts"),
        getById: (id) => request(`/admin/posts/${id}`),
        create: (postData) => request("/admin/posts", { method: "POST", body: postData }),
        update: (id, postData) => request(`/admin/posts/${id}`, { method: "PUT", body: postData }),
        delete: (id) => request(`/admin/posts/${id}`, { method: "DELETE" })
    },

    // 5. Category Management API
    categories: {
        getAll: () => request("/admin/categories"),
        getById: (id) => request(`/admin/categories/${id}`),
        create: (catData) => request("/admin/categories", { method: "POST", body: catData }),
        update: (id, catData) => request(`/admin/categories/${id}`, { method: "PUT", body: catData }),
        delete: (id) => request(`/admin/categories/${id}`, { method: "DELETE" })
    },

    // 6. Comment Management API
    comments: {
        getAll: () => request("/admin/comments"),
        delete: (id) => request(`/admin/comments/${id}`, { method: "DELETE" })
    }
};
```

---

## 5. Cập nhật các Component để gán API

### 5.1 Thay đổi logic trong `Admin.jsx`

Hãy cập nhật file `Admin.jsx` để thay thế dữ liệu ảo `INITIAL_USERS` và `INITIAL_POSTS` bằng các lệnh gọi API thực tế.

Dưới đây là ví dụ cấu trúc lại code chính trong `Admin.jsx`:

```jsx
import React, { useState, useEffect } from "react";
import { COLORS, NAV_ITEMS } from "./BlogAdmin/constants";
import UserFormModal from "./BlogAdmin/UserFormModal";
import PostForm from "./BlogAdmin/PostForm";
import { DashboardPage, UsersPage, PostDetailPage } from "./BlogAdmin/Pages";
import { api } from "./BlogAdmin/api"; // Import bộ helper gọi API

export default function Admin() {
    const [page, setPage] = useState("tong-quan");
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [userModal, setUserModal] = useState({ open: false, mode: "add", data: null });
    const [postFormMode, setPostFormMode] = useState(null); // 'add' | 'edit'
    const [editingPost, setEditingPost] = useState(null);
    const [selectedPost, setSelectedPost] = useState(null);

    const goTo = (pageId) => { setPage(pageId); };

    // --- Tự động tải dữ liệu từ API khi vào trang ---
    useEffect(() => {
        loadAllData();
    }, []);

    const loadAllData = async () => {
        setLoading(true);
        setError(null);
        try {
            const fetchedPosts = await api.posts.getAll();
            const fetchedUsers = await api.users.getAll();
            setPosts(fetchedPosts);
            setUsers(fetchedUsers);
        } catch (err) {
            setError(err.status === 401 ? "Bạn cần đăng nhập trước!" : err.message);
        } finally {
            setLoading(false);
        }
    };

    // --- Logic điều khiển Người dùng qua API ---
    const saveUser = async (data) => {
        try {
            // Chuyển đổi dữ liệu form sang cấu trúc API mong đợi
            const apiData = {
                username: data.username,
                email: data.email,
                password: data.password || "123456", // Backend bắt buộc password khi thêm mới
                admin: data.role === "Admin"
            };

            if (userModal.mode === "add") {
                const newUser = await api.users.create(apiData);
                setUsers([newUser, ...users]);
            } else {
                const updatedUser = await api.users.update(userModal.data.id, apiData);
                setUsers(users.map(u => u.id === userModal.data.id ? updatedUser : u));
            }
            setUserModal({ open: false, mode: "add", data: null });
        } catch (err) {
            alert("Lỗi khi lưu người dùng: " + err.message);
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
            try {
                await api.users.delete(id);
                setUsers(users.filter(u => u.id !== id));
            } catch (err) {
                alert("Lỗi khi xóa người dùng: " + err.message);
            }
        }
    };

    // --- Logic điều khiển Bài viết qua API ---
    const savePost = async (data) => {
        try {
            const apiData = {
                title: data.title,
                slug: data.title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""), // Tạo slug đơn giản từ tiêu đề
                content: data.content,
                published: data.status === "Đã xuất bản",
                categoryId: data.categoryId || 1 // Gán ID danh mục mặc định
            };

            if (postFormMode === "add") {
                const newPost = await api.posts.create(apiData);
                setPosts([newPost, ...posts]);
            } else {
                const updatedPost = await api.posts.update(editingPost.id, apiData);
                setPosts(posts.map(p => p.id === editingPost.id ? updatedPost : p));
            }
            goTo("tong-quan");
        } catch (err) {
            alert("Lỗi khi lưu bài viết: " + err.message);
        }
    };

    const deletePost = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
            try {
                await api.posts.delete(id);
                setPosts(posts.filter(p => p.id !== id));
            } catch (err) {
                alert("Lỗi khi xóa bài viết: " + err.message);
            }
        }
    };

    if (loading) return <div style={{ padding: 25 }}>Đang tải dữ liệu từ API...</div>;
    if (error) return <div style={{ padding: 25, color: COLORS.red }}>Lỗi: {error}</div>;

    return (
        // Giữ nguyên phần JSX render nhưng truyền các props và hàm xử lý tương ứng
        // ...
    );
}
```

### 5.2 Cấu hình form Bài viết (`PostForm.jsx`)

Để đồng bộ với database thực tế, thay vì chọn danh mục cứng bằng các chuỗi chữ, bạn cần fetch danh mục từ API `/api/admin/categories` và render làm dropdown:

1. Thêm `useEffect` để gọi `api.categories.getAll()` để lấy danh sách danh mục thực tế.
2. Hiển thị danh mục động trong dropdown `<select>`:
```jsx
<select 
  value={form.categoryId} 
  onChange={(e) => set("categoryId", Number(e.target.value))}
>
  <option value="">Chọn danh mục</option>
  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
</select>
```

### 5.3 Cấu hình form Người dùng (`UserFormModal.jsx`)

Lưu ý rằng backend Spring Boot bắt buộc mật khẩu (`password`) khi tạo tài khoản và dùng trường dữ liệu `username` thay vì `name`. 
Hãy chỉnh sửa `UserFormModal.jsx`:

1. Thay thế ô nhập `Họ và tên` thành `Tên tài khoản (username)` và ánh xạ vào biến state: `form.username`.
2. Nếu ở chế độ thêm (`mode === "add"`), hãy thêm một ô nhập `Mật khẩu (password)` để gửi lên backend:
```jsx
{mode === "add" && (
    <div style={{ marginBottom: 14 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Mật khẩu</label>
        <input 
            type="password" 
            value={form.password || ""} 
            onChange={(e) => set("password", e.target.value)} 
            style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: "10px 12px" }} 
        />
    </div>
)}
```
3. Khi submit, kiểm tra nếu `mode === "add"` mà mật khẩu trống thì báo lỗi.
