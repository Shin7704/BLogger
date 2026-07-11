import React, { useState, useEffect } from "react";
import { COLORS, NAV_ITEMS } from "./BlogAdmin/constantsAdmin";

// Import các trang module độc lập từ thư mục con BlogAdmin để hiển thị động trong Workspace
import Page from "./BlogAdmin/Page";
import UserPage from "./BlogAdmin/UserPage";
import PostPage, { PostDetailView } from "./BlogAdmin/PostPage";
import CommentPage from "./BlogAdmin/CommentPage";
import CategoryPage from "./BlogAdmin/CategoryPage";

// Import các hộp thoại (modal) và biểu mẫu (form) từ thư mục con BlogAdmin
import UserFormModal from "./BlogAdmin/UserForm";
import CategoryFormModal from "./BlogAdmin/CategoryForm";
import PostForm from "./BlogAdmin/PostForm";
import AdminProfilePage from "./BlogAdmin/AdminProfile";
import FeedbackPage from "./BlogAdmin/FeedbackPage";

// Import đối tượng gọi API dành riêng cho quyền Admin
import { api } from "./BlogAdmin/apiAdmin";

/**
 * Component Admin - Trang quản trị chính của hệ thống Blog.
 * Quản lý trạng thái đăng nhập, điều hướng menu, đồng bộ dữ liệu với API Backend
 * và phân phối các chức năng CRUD cho các component con.
 */
export default function Admin() {
    // State lưu trang hiện tại (lấy từ localStorage hoặc mặc định là 'tong-quan')
    const [page, setPage] = useState(() => {
        return localStorage.getItem("admin_current_page") || "tong-quan";
    });
    // State điều khiển đóng/mở sidebar trên thiết bị di động (mobile)
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Các state lưu trữ dữ liệu thực thể đồng bộ từ database
    const [currentAdmin, setCurrentAdmin] = useState(null); // Thông tin tài khoản Admin hiện tại
    const [users, setUsers] = useState([]);                  // Danh sách tài khoản người dùng
    const [posts, setPosts] = useState([]);                  // Danh sách tất cả bài viết
    const [comments, setComments] = useState([]);            // Danh sách tất cả bình luận
    const [categories, setCategories] = useState([]);        // Danh sách tất cả danh mục bài viết
    const [feedbacks, setFeedbacks] = useState([]);          // Danh sách phản hồi/đóng góp ý kiến
    const [loading, setLoading] = useState(false);           // Trạng thái đang tải dữ liệu
    const [error, setError] = useState(null);                // Lưu trữ thông báo lỗi kết nối

    // Các state phục vụ xác thực người dùng
    const [isLoggedIn, setIsLoggedIn] = useState(false);     // Trạng thái đã đăng nhập hay chưa
    const [loginForm, setLoginForm] = useState({ username: "", password: "" }); // Dữ liệu form đăng nhập
    const [loginError, setLoginError] = useState("");        // Lưu thông báo lỗi đăng nhập

    // Trạng thái hiển thị modal thêm/sửa người dùng và danh mục
    const [userModal, setUserModal] = useState({ open: false, mode: "add", data: null });
    const [categoryModal, setCategoryModal] = useState({ open: false, mode: "add", data: null });
    
    // Trạng thái biểu mẫu bài viết: null (không hiển thị) | 'add' (tạo mới) | 'edit' (sửa)
    const [postFormMode, setPostFormMode] = useState(null); 
    const [editingPost, setEditingPost] = useState(null);    // Bài viết đang được chỉnh sửa
    const [selectedPost, setSelectedPost] = useState(null);  // Bài viết đang được xem chi tiết

    /**
     * Hàm điều hướng giữa các trang chức năng trong trang quản trị.
     * Lưu vết trang đang đứng vào localStorage để khi reload không bị mất trạng thái.
     * 
     * @param {string} pageId - Khóa định danh của trang (ví dụ: 'bai-viet', 'tong-quan')
     */
    function goTo(pageId) {
        setPage(pageId);
        localStorage.setItem("admin_current_page", pageId);
        setSidebarOpen(false);
        window.scrollTo?.({ top: 0, behavior: "smooth" });
    }

    // Effect chạy duy nhất 1 lần khi component được render lần đầu (mount) để kiểm tra đăng nhập
    useEffect(() => {
        checkAuth();
    }, []);

    /**
     * Kiểm tra trạng thái đăng nhập hiện tại bằng cách gọi API /auth/me.
     * Nếu có Session cookie hợp lệ và quyền hạn là Admin, cho phép truy cập.
     */
    const checkAuth = async () => {
        try {
            const adminUser = await api.auth.me();
            setCurrentAdmin(adminUser);
            setIsLoggedIn(true);
            loadAllData(); // Đăng nhập hợp lệ -> Tải toàn bộ cơ sở dữ liệu
        } catch (err) {
            setIsLoggedIn(false);
            setCurrentAdmin(null);
        }
    };

    /**
     * Tải và đồng bộ hóa toàn bộ dữ liệu từ API Backend.
     * Thực hiện ánh xạ (mapping) từ cấu trúc DTO nhận về sang định dạng hiển thị ở Client.
     */
    const loadAllData = async () => {
        setLoading(true);
        setError(null);
        try {
            // Thực hiện gọi song song tất cả API thống kê và quản lý bằng await
            const fetchedPosts = await api.posts.getAll();
            const fetchedUsers = await api.users.getAll();
            const fetchedCategories = await api.categories.getAll();
            const fetchedComments = await api.comments.getAll();
            const fetchedFeedbacks = await api.feedbacks.getAll();

            // Ánh xạ danh sách bài viết từ DTO Backend
            const mappedPosts = fetchedPosts.map(p => ({
                id: p.id,
                title: p.title,
                slug: p.slug,
                content: p.content,
                published: p.published,
                categoryId: p.categoryId,
                category: p.categoryName || "Chưa phân loại",
                author: p.authorName || "Quản trị viên",
                status: p.published ? "Đã xuất bản" : "Bản nháp",
                date: p.createdAt ? new Date(p.createdAt).toLocaleDateString("vi-VN") : "Chưa rõ",
                imageUrl: localStorage.getItem('post_image_' + p.id) || null // Đọc ảnh đại diện tạm thời từ LocalStorage
            }));

            // Ánh xạ danh sách người dùng từ DTO Backend
            const mappedUsers = fetchedUsers.map(u => ({
                id: u.id,
                name: u.username,
                email: u.email,
                role: u.admin ? "Admin" : "User",
                status: "Hoạt động",
                date: u.createdAt ? new Date(u.createdAt).toLocaleDateString("vi-VN") : "Chưa rõ"
            }));

            // Ánh xạ danh mục và tự động tính số lượng bài viết thuộc danh mục đó
            const mappedCategories = fetchedCategories.map(c => ({
                id: c.id,
                name: c.name,
                slug: c.slug,
                count: fetchedPosts.filter(p => p.categoryId === c.id).length
            }));

            // Ánh xạ danh sách bình luận
            const mappedComments = fetchedComments.map(c => ({
                id: c.id,
                content: c.content,
                post: c.postTitle || "Bài viết không tồn tại",
                author: c.username || "Ẩn danh",
                status: "Đã duyệt",
                date: c.createdAt ? new Date(c.createdAt).toLocaleDateString("vi-VN") : "Chưa rõ"
            }));

            // Cập nhật State
            setPosts(mappedPosts);
            setUsers(mappedUsers);
            setCategories(mappedCategories);
            setComments(mappedComments);
            setFeedbacks(fetchedFeedbacks);

            // Mặc định chọn xem bài viết đầu tiên nếu có để hiển thị khung xem nhanh
            if (mappedPosts.length > 0) {
                setSelectedPost(mappedPosts[0]);
            }
        } catch (err) {
            setError(err.message || "Không thể tải dữ liệu từ máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    /**
     * Xử lý đăng nhập bằng username và password.
     */
    const handleLogin = async () => {
        setLoginError("");
        try {
            const adminUser = await api.auth.login(loginForm.username, loginForm.password);
            setCurrentAdmin(adminUser);
            setIsLoggedIn(true);
            loadAllData(); // Tải dữ liệu hệ thống
        } catch (err) {
            setLoginError(err.message || "Tên đăng nhập hoặc mật khẩu không chính xác.");
        }
    };

    /**
     * Hủy bỏ Session hiện tại phía backend và xóa state phía client.
     */
    const handleLogout = async () => {
        try {
            await api.auth.logout();
        } catch (err) {
            console.warn("Lỗi khi gọi API logout:", err.message);
        }
        // Reset toàn bộ thông tin đăng nhập và điều hướng về tổng quan
        setIsLoggedIn(false);
        setCurrentAdmin(null);
        setLoginForm({ username: "", password: "" });
        localStorage.removeItem("admin_current_page");
        setPage("tong-quan");
    };

    /* ==========================================
     * 1. HÀM CHỨC NĂNG: QUẢN LÝ NGƯỜI DÙNG (USER)
     * ========================================== */
    function openAddUser() { setUserModal({ open: true, mode: "add", data: null }); }
    function openEditUser(user) { setUserModal({ open: true, mode: "edit", data: user }); }
    function closeUserModal() { setUserModal({ open: false, mode: "add", data: null }); }
    
    /**
     * Lưu thông tin người dùng (tạo mới hoặc cập nhật).
     * Ánh xạ các trường dữ liệu phù hợp với định dạng Request của Backend.
     */
    async function saveUser(data) {
        try {
            const apiData = {
                username: data.name, // Client dùng field 'name', API dùng field 'username'
                email: data.email,
                admin: data.role === "Admin"
            };

            if (userModal.mode === "add") {
                apiData.password = data.password || "123456"; // Mật khẩu mặc định nếu bỏ trống
                await api.users.create(apiData);
            } else {
                // Đối với cập nhật, chỉ gửi password nếu người dùng nhập mật khẩu mới
                if (data.password && data.password.trim() !== "") {
                    apiData.password = data.password;
                }
                await api.users.update(userModal.data.id, apiData);
            }
            closeUserModal();
            loadAllData(); // Tải lại danh sách
        } catch (err) {
            alert("Lỗi khi lưu người dùng: " + err.message);
        }
    }

    /** Xóa tài khoản người dùng theo ID */
    async function deleteUser(id) {
        if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
            try {
                await api.users.delete(id);
                loadAllData();
            } catch (err) {
                alert("Lỗi khi xóa người dùng: " + err.message);
            }
        }
    }

    /* ==========================================
     * 2. HÀM CHỨC NĂNG: QUẢN LÝ DANH MỤC (CATEGORY)
     * ========================================== */
    function openAddCategory() { setCategoryModal({ open: true, mode: "add", data: null }); }
    function openEditCategory(cat) { setCategoryModal({ open: true, mode: "edit", data: cat }); }
    function closeCategoryModal() { setCategoryModal({ open: false, mode: "add", data: null }); }
    
    /** Lưu danh mục (Thêm mới hoặc sửa tên danh mục) */
    async function saveCategory(data) {
        try {
            const apiData = {
                name: data.name,
                // Tạo slug URL tự động bằng cách viết thường, thay khoảng trắng thành dấu gạch ngang
                slug: data.name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "")
            };

            if (categoryModal.mode === "add") {
                await api.categories.create(apiData);
            } else {
                await api.categories.update(categoryModal.data.id, apiData);
            }
            closeCategoryModal();
            loadAllData();
        } catch (err) {
            alert("Lỗi khi lưu danh mục: " + err.message);
        }
    }

    /** Xóa danh mục bài viết */
    async function deleteCategory(id) {
        if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
            try {
                await api.categories.delete(id);
                loadAllData();
            } catch (err) {
                alert("Lỗi khi xóa danh mục: " + err.message);
            }
        }
    }

    /* ==========================================
     * 3. HÀM CHỨC NĂNG: QUẢN LÝ BÀI VIẾT (POST)
     * ========================================== */
    function openNewPost() { setEditingPost(null); setPostFormMode("add"); goTo("viet-bai-moi"); }
    function openEditPost(post) { setEditingPost(post); setPostFormMode("edit"); goTo("viet-bai-moi"); }
    function cancelPostForm() { setPostFormMode(null); setEditingPost(null); goTo("bai-viet"); }
    
    /** Lưu bài viết mới hoặc bài viết cập nhật */
    async function savePost(data) {
        try {
            const apiData = {
                title: data.title,
                slug: data.title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""),
                content: data.content,
                published: data.status === "Đã xuất bản", // Đổi trạng thái hiển thị dạng text sang boolean
                categoryId: data.categoryId
            };

            if (postFormMode === "add") {
                const newPost = await api.posts.create(apiData);
                // Lưu ảnh minh họa vào LocalStorage để giả lập (vì backend chưa hỗ trợ upload file)
                if (newPost && newPost.id && data.imageUrl) {
                    try {
                        localStorage.setItem('post_image_' + newPost.id, data.imageUrl);
                    } catch (e) {
                        console.error("Không thể lưu ảnh vào LocalStorage do giới hạn dung lượng", e);
                    }
                }
            } else if (editingPost) {
                await api.posts.update(editingPost.id, apiData);
                if (data.imageUrl) {
                    try {
                        localStorage.setItem('post_image_' + editingPost.id, data.imageUrl);
                    } catch (e) {
                        console.error("Không thể lưu ảnh vào LocalStorage do giới hạn dung lượng", e);
                    }
                } else {
                    localStorage.removeItem('post_image_' + editingPost.id);
                }
            }
            setPostFormMode(null);
            setEditingPost(null);
            goTo("bai-viet");
            loadAllData();
        } catch (err) {
            alert("Lỗi khi lưu bài viết: " + err.message);
        }
    }

    /** Xóa bài viết khỏi hệ thống */
    async function deletePost(id) {
        if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
            try {
                await api.posts.delete(id);
                localStorage.removeItem('post_image_' + id); // Xóa ảnh tương ứng
                loadAllData();
                // Reset state bài viết đang chọn xem chi tiết nếu bài viết đó vừa bị xóa
                if (selectedPost && selectedPost.id === id) {
                    setSelectedPost(null);
                }
            } catch (err) {
                alert("Lỗi khi xóa bài viết: " + err.message);
            }
        }
    }
    
    /** Chuyển hướng sang xem giao diện chi tiết bài viết */
    function viewPostDetail(post) { setSelectedPost(post); goTo("chi-tiet-bai-viet"); }

    /* ==========================================
     * 4. HÀM CHỨC NĂNG: QUẢN LÝ BÌNH LUẬN (COMMENT)
     * ========================================== */
    async function deleteComment(id) {
        if (window.confirm("Bạn có chắc chắn muốn xóa bình luận này?")) {
            try {
                await api.comments.delete(id);
                loadAllData();
            } catch (err) {
                alert("Lỗi khi xóa bình luận: " + err.message);
            }
        }
    }

    /* ==========================================
     * 5. HÀM CHỨC NĂNG: QUẢN LÝ Ý KIẾN / PHẢN HỒI (FEEDBACK)
     * ========================================== */
    async function deleteFeedback(id) {
        if (window.confirm("Bạn có chắc chắn muốn xóa đóng góp ý kiến này?")) {
            try {
                await api.feedbacks.delete(id);
                loadAllData();
            } catch (err) {
                alert("Lỗi khi xóa đóng góp ý kiến: " + err.message);
            }
        }
    }

    // --- HIỂN THỊ GIAO DIỆN ĐĂNG NHẬP NẾU CHƯA XÁC THỰC ---
    if (!isLoggedIn) {
        return (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: COLORS.bg, fontFamily: "Arial, sans-serif" }}>
                <div style={{ background: "#fff", padding: "35px 30px", borderRadius: 14, boxShadow: "0 10px 25px rgba(0,0,0,0.05)", width: 360 }}>
                    <h2 style={{ color: COLORS.navy, marginTop: 0, marginBottom: 6 }}>📝 Blog Admin</h2>
                    <p style={{ color: COLORS.muted, fontSize: 13, marginBottom: 20 }}>Đăng nhập vào hệ thống quản trị</p>
                    {loginError && <div style={{ color: COLORS.red, fontSize: 12, marginBottom: 12, background: "#fdeaea", padding: 8, borderRadius: 6 }}>{loginError}</div>}
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Tên đăng nhập (username)</label>
                        <input value={loginForm.username} onChange={e => setLoginForm({ ...loginForm, username: e.target.value })} style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: 10, boxSizing: "border-box" }} />
                    </div>
                    <div style={{ marginBottom: 18 }}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Mật khẩu</label>
                        <input type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 9, padding: 10, boxSizing: "border-box" }} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
                    </div>
                    <button onClick={handleLogin} style={{ width: "100%", background: COLORS.blue, color: "#fff", border: "none", borderRadius: 9, padding: 12, fontWeight: 600, cursor: "pointer" }}>Đăng nhập</button>
                </div>
            </div>
        );
    }

    // Hiển thị màn hình chờ khi tải dữ liệu ban đầu
    if (loading) return <div style={{ padding: 28, fontFamily: "Arial", color: COLORS.navy }}>Đang đồng bộ dữ liệu từ API...</div>;
    
    // Hiển thị giao diện báo lỗi nếu mất kết nối hoặc Backend offline
    if (error) return (
        <div style={{ padding: 28, fontFamily: "Arial", color: COLORS.red }}>
            <h3>Lỗi kết nối máy chủ!</h3>
            <p>{error}</p>
            <button onClick={loadAllData} style={{ padding: "8px 16px", background: COLORS.blue, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>Thử lại</button>
        </div>
    );

    return (
        <div style={{ fontFamily: '"Segoe UI","Helvetica Neue",Arial,"Noto Sans",sans-serif', background: COLORS.bg, color: COLORS.ink, minHeight: "100vh" }}>
            <div style={{ display: "flex", minHeight: "100vh" }}>

                {/* SIDEBAR ĐIỀU HƯỚNG BÊN TRÁI */}
                <aside style={{ width: 250, flexShrink: 0, background: COLORS.navy, color: "#c9d1e8", display: "flex", flexDirection: "column", position: sidebarOpen ? "fixed" : "sticky", left: sidebarOpen ? 0 : undefined, top: 0, height: "100vh", zIndex: 50, transition: ".2s" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 20px", fontWeight: 700, color: "#fff", fontSize: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                        <span style={{ width: 28, height: 28, borderRadius: 8, background: COLORS.blue, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14 }}>📝</span>
                        Blog Admin
                    </div>
                    <nav style={{ flex: 1, padding: "14px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
                        {NAV_ITEMS.map((item) => {
                            // Xác định xem menu này có đang hoạt động hay không để gán class active
                            const active = page === item.key || (item.key === "bai-viet" && (page === "chi-tiet-bai-viet" || page === "viet-bai-moi"));
                            return (
                                <a key={item.key} onClick={() => goTo(item.key)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, color: active ? "#fff" : "#aab3d1", textDecoration: "none", fontSize: 14, cursor: "pointer", background: active ? COLORS.blue : "transparent", fontWeight: active ? 600 : 400 }}>
                                    <span style={{ width: 18, textAlign: "center", fontSize: 15 }}>{item.icon}</span>
                                    {item.label}
                                </a>
                            );
                        })}
                    </nav>
                    <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        <a onClick={handleLogout} style={{ color: "#d29797", textDecoration: "none", fontSize: 14, display: "flex", gap: 10, alignItems: "center", cursor: "pointer" }}>🚪 Đăng xuất</a>
                    </div>
                </aside>

                {/* KHU VỰC HIỂN THỊ NỘI DUNG CHÍNH (WORKSPACE) */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    
                    {/* THANH HEADER PHÍA TRÊN */}
                    <div style={{ display: "flex", alignItems: "center", justifyContext: "flex-end", padding: "16px 28px", background: "#fff", borderBottom: `1px solid ${COLORS.line}`, justifyContent: "flex-end" }}>
                        <div
                            onClick={() => goTo("thong-tin-admin")}
                            style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
                            title="Thông tin Admin"
                        >
                            <div style={{
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: "bold",
                                fontSize: 14
                            }}>
                                {(currentAdmin?.username || "A").charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{currentAdmin?.username || "Admin"}</div>
                                <div style={{ fontSize: 11.5, color: COLORS.muted }}>Quản trị viên</div>
                            </div>
                        </div>
                    </div>

                    {/* VÙNG CHỨA CÁC TRANG DYNAMIC MODULES */}
                    <div style={{ padding: "24px 28px 60px" }}>
                        {page === "tong-quan" && (
                            <Page users={users} posts={posts} categories={categories} comments={comments} openNewPost={openNewPost} viewPostDetail={viewPostDetail} openEditPost={openEditPost} deletePost={deletePost} />
                        )}
                        {page === "nguoi-dung" && (
                            <UserPage users={users} openAddUser={openAddUser} openEditUser={openEditUser} deleteUser={deleteUser} />
                        )}
                        {page === "bai-viet" && (
                            <PostPage posts={posts} openNewPost={openNewPost} viewPostDetail={viewPostDetail} openEditPost={openEditPost} deletePost={deletePost} />
                        )}
                        {page === "chi-tiet-bai-viet" && selectedPost && (
                            <PostDetailView selectedPost={selectedPost} goTo={goTo} openEditPost={openEditPost} deletePost={deletePost} />
                        )}
                        {page === "viet-bai-moi" && (
                            <PostForm mode={postFormMode || "add"} initialData={editingPost} onCancel={cancelPostForm} onSave={savePost} />
                        )}
                        {page === "binh-luan" && (
                            <CommentPage comments={comments} deleteComment={deleteComment} />
                        )}
                        {page === "danh-muc" && (
                            <CategoryPage categories={categories} openAddCategory={openAddCategory} openEditCategory={openEditCategory} deleteCategory={deleteCategory} />
                        )}
                        {page === "thong-tin-admin" && (
                            <AdminProfilePage currentAdmin={currentAdmin} />
                        )}
                        {page === "dong-gop" && (
                            <FeedbackPage feedbacks={feedbacks} deleteFeedback={deleteFeedback} />
                        )}
                    </div>
                </div>
            </div>

            {/* CÁC DIALOG/MODALS HIỂN THỊ DẠNG OVERLAY ĐÈ LÊN MÀN HÌNH */}
            {userModal.open && (
                <UserFormModal mode={userModal.mode} initialData={userModal.data} onClose={closeUserModal} onSave={saveUser} />
            )}
            {categoryModal.open && (
                <CategoryFormModal mode={categoryModal.mode} initialData={categoryModal.data} onClose={closeCategoryModal} onSave={saveCategory} />
            )}
        </div>
    );
}