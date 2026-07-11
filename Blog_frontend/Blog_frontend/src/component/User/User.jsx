import React, { useState, useEffect } from "react";
import { c } from "./BlogUser/constantsUser";
import { NavBar, Footer, LoginModal, SignupModal } from "./BlogUser/SharedUIUser";
import HomePage from "./BlogUser/Home";
import { BlogPage, BlogDetailPage } from "./BlogUser/Blog";
import AboutPage from "./BlogUser/Aboutme";
import ContactPage from "./BlogUser/Contact";
import ProfilePage from "./BlogUser/ProfilePage";

import { userApi } from "./BlogUser/apiUser";

/**
 * Component UserApp (User.jsx) - Điểm điều phối giao diện phía người dùng (Client-side Public & User).
 * Quản lý Session người dùng, điều hướng trang tĩnh/động, đồng bộ hóa danh sách bài viết/danh mục công khai.
 */
export default function UserApp() {
  // Trạng thái trang hiện tại (home | blog | blog-detail | about | contact | profile)
  const [page, setPage] = useState("home");
  
  // Các state lọc và tìm kiếm bài viết công khai
  const [blogFilter, setBlogFilter] = useState("Tất cả");
  const [blogSearch, setBlogSearch] = useState("");
  
  // Trạng thái hiển thị hộp thoại đăng nhập/đăng ký
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Các state lưu trữ dữ liệu đồng bộ từ Backend
  const [posts, setPosts] = useState([]);                  // Danh sách bài viết công khai
  const [categories, setCategories] = useState([]);        // Danh sách danh mục bài viết
  const [selectedPost, setSelectedPost] = useState(null);  // Bài viết đang được chọn xem chi tiết
  const [currentUser, setCurrentUser] = useState(null);    // Phiên đăng nhập người dùng hiện tại
  const [loading, setLoading] = useState(true);           // Trạng thái tải dữ liệu ban đầu

  // Chạy duy nhất 1 lần khi load trang để lấy thông tin phiên làm việc và dữ liệu bài viết công khai
  useEffect(() => {
    const init = async () => {
      try {
        // 1. Kiểm tra xem người dùng đã đăng nhập chưa
        try {
          const user = await userApi.auth.me();
          setCurrentUser(user);
        } catch (e) {
          setCurrentUser(null);
        }

        // 2. Lấy toàn bộ danh sách bài viết đã xuất bản
        const fetchedPosts = await userApi.posts.getAll();
        const mappedPosts = fetchedPosts.map(p => {
          // Gán màu sắc đặc trưng cho từng loại tag danh mục
          const tagColor = p.categoryName === "Web Development" || p.categoryName === "Web" ? c.blue : 
                           p.categoryName === "AI" || p.categoryName === "AI / Machine Learning" ? c.purple :
                           p.categoryName === "Cyber Security" ? c.green : "#f59e0b";
          return {
            id: p.id,
            title: p.title,
            slug: p.slug,
            content: p.content,
            // Tạo đoạn tóm tắt ngắn từ nội dung HTML của bài viết
            excerpt: p.content ? (p.content.replace(/<[^>]*>/g, '').slice(0, 120) + "...") : "Không có nội dung mô tả...",
            category: p.categoryName || "Chưa phân loại",
            tag: p.categoryName || "Khác",
            tagColor: tagColor,
            date: p.createdAt ? new Date(p.createdAt).toLocaleDateString("vi-VN") : "Chưa rõ",
            // Giả lập thời gian đọc bài dựa trên độ dài chuỗi nội dung (cứ 500 ký tự tốn 1 phút đọc)
            read: `${Math.max(1, Math.ceil((p.content || "").length / 500))} phút đọc`,
            author: p.authorName || "Quản trị viên"
          };
        });
        setPosts(mappedPosts);

        // 3. Lấy danh sách danh mục và đếm số lượng bài viết thuộc danh mục đó
        const fetchedCats = await userApi.categories.getAll();
        const mappedCats = fetchedCats.map(cat => ({
          name: cat.name,
          count: fetchedPosts.filter(p => p.categoryId === cat.id).length,
          color: cat.name === "Web Development" || cat.name === "Web" ? c.blue :
                 cat.name === "AI" || cat.name === "AI / Machine Learning" ? c.purple :
                 cat.name === "Cyber Security" ? c.green : "#f59e0b"
        }));
        setCategories(mappedCats);

      } catch (err) {
        console.error("Lỗi khi kết nối đến cơ sở dữ liệu:", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  /**
   * Hàm chuyển hướng trang và cuộn lên đầu trang mượt mà.
   * 
   * @param {string} p - Trang đích
   * @param {string|null} filter - Bộ lọc danh mục truyền đi (nếu có)
   * @param {Object|null} targetPost - Bài viết cụ thể để xem chi tiết
   */
  const go = (p, filter, targetPost) => {
    setPage(p);
    if (p === "blog") {
      setBlogFilter(filter || "Tất cả");
      setBlogSearch("");
    }
    if (p === "blog-detail" && targetPost) {
      setSelectedPost(targetPost);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Xử lý tìm kiếm bài viết từ thanh Header */
  const handleHeaderSearch = (keyword) => {
    setBlogFilter("Tất cả");
    setBlogSearch(keyword);
    setPage("blog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Xử lý Đăng xuất người dùng */
  const handleLogout = async () => {
    try {
      await userApi.auth.logout();
    } catch (e) {
      console.warn("Lỗi khi gọi API logout:", e.message);
    }
    setCurrentUser(null);
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Màn hình chờ kết nối API khi load ứng dụng lần đầu
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
        <div style={{ fontSize: 16, color: c.textDim }}>Đang kết nối cơ sở dữ liệu...</div>
      </div>
    );
  }

  // Khai báo bảng ánh xạ để render động trang tương ứng theo biến state page
  const pages = {
    home: <HomePage go={go} posts={posts} categories={categories} currentUser={currentUser} />,
    blog: <BlogPage key={blogFilter + "|" + blogSearch} go={go} initialFilter={blogFilter} initialSearch={blogSearch} posts={posts} categories={categories} />,
    "blog-detail": <BlogDetailPage go={go} selectedPost={selectedPost} currentUser={currentUser} posts={posts} categories={categories} />,
    about: <AboutPage go={go} />,
    contact: <ContactPage go={go} currentUser={currentUser} />,
    profile: <ProfilePage go={go} currentUser={currentUser} onLogout={handleLogout} />,
  };

  return (
    <div style={{ minHeight: "100vh", background: c.bg, fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Thanh điều hướng Header */}
      <NavBar 
        page={page} 
        go={go} 
        onOpenLogin={() => setShowLogin(true)} 
        onSearch={handleHeaderSearch} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      
      {/* Render Component trang hiện tại */}
      {pages[page]}
      
      {/* Chân trang */}
      <Footer go={go} categories={categories} />
      
      {/* Modal đăng ký */}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} />}
      
      {/* Modal đăng nhập */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={() => { setShowLogin(false); setShowSignup(true); }}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            setShowLogin(false);
          }}
        />
      )}
    </div>
  );
}