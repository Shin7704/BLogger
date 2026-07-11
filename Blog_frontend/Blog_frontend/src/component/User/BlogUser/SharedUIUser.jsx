import React, { useState } from "react";
import { Search, Moon } from "lucide-react";
import { c, dk } from "./constantsUser";
// Import các Form vừa được tách riêng ra
import { LoginForm, SignupForm } from "./Register";

/* ==========================================================================
   COMPONENT: Tag — nhãn danh mục nhỏ
   ========================================================================== */

/**
 * Component Tag dùng để hiển thị một nhãn (badge) nhỏ gọn,
 * phục vụ việc dán nhãn cho danh mục hoặc tag bài viết với màu sắc tùy biến.
 *
 * @component
 * @param {object} props
 * @param {string} props.color - Mã màu hex hoặc tên màu CSS để tô điểm cho tag
 * @param {React.ReactNode} props.children - Nội dung text hiển thị bên trong tag
 * @returns {React.ReactElement} Nhãn Tag được style dạng bo tròn
 */
export function Tag({ color, children }) {
  return (
    // Style inline cho thẻ tag, sử dụng độ mờ 18% của màu chủ đạo làm hình nền
    <span style={{
      display: "inline-block", padding: "4px 12px", borderRadius: 20,
      fontSize: 11, fontWeight: 600, background: `${color}18`, color: color
    }}>
      {children}
    </span>
  );
}

import { Code2, Cpu, Shield, Terminal } from "lucide-react";

/**
 * Hàm helper tự động ánh xạ Lucide Icon phù hợp với tên của category/tag.
 *
 * @param {string} categoryOrTag - Tên danh mục hoặc tag bài viết
 * @returns {React.Component} Lucide Icon Component tương ứng
 */
function getPostIcon(categoryOrTag) {
  const lower = (categoryOrTag || "").toLowerCase();
  if (lower.includes("web") || lower.includes("lập trình") || lower.includes("code")) return Code2;
  if (lower.includes("ai") || lower.includes("machine") || lower.includes("intelligence")) return Cpu;
  if (lower.includes("security") || lower.includes("bảo mật") || lower.includes("an ninh") || lower.includes("sql")) return Shield;
  if (lower.includes("linux") || lower.includes("terminal") || lower.includes("hệ điều hành")) return Terminal;
  return Code2; // Trả về icon mặc định nếu không khớp
}

/* ==========================================================================
   COMPONENT: PostCard — thẻ bài viết trên danh sách
   ========================================================================== */

/**
 * Component PostCard đại diện cho một thẻ xem trước (preview card) của bài viết.
 * Hiển thị ảnh minh họa (màu gradient + icon theo danh mục), tag, tiêu đề, tóm tắt và thông tin ngày đăng.
 *
 * @component
 * @param {object} props
 * @param {object} props.post - Đối tượng chứa thông tin chi tiết bài viết (title, excerpt, date, read, tag, tagColor...)
 * @param {function} props.go - Hàm điều hướng chuyển trang
 * @returns {React.ReactElement} Thẻ bài viết
 */
export function PostCard({ post, go }) {
  const Icon = getPostIcon(post.category || post.tag);
  return (
    <div
      // Sự kiện click chuyển hướng tới trang chi tiết bài viết (blog-detail) kèm tham số bài viết hiện tại
      onClick={() => go("blog-detail", null, post)}
      style={{
        background: c.card, border: `1px solid ${c.border}`, borderRadius: 14,
        overflow: "hidden", cursor: "pointer", transition: "box-shadow .2s",
      }}
    >
      {/* Khối ảnh đại diện bài viết với màu gradient và icon nổi bật ở giữa */}
      <div style={{
        height: 130, background: `linear-gradient(135deg, ${post.tagColor}22, ${c.bg})`,
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <Icon size={34} color={post.tagColor} strokeWidth={1.2} />
      </div>
      {/* Vùng chứa thông tin mô tả chi tiết của bài viết */}
      <div style={{ padding: "16px 18px" }}>
        <Tag color={post.tagColor}>{post.tag}</Tag>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.text, marginTop: 10, lineHeight: 1.4 }}>
          {post.title}
        </div>
        <div style={{ fontSize: 12.5, color: c.textFaint, marginTop: 8, lineHeight: 1.6 }}>
          {post.excerpt}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: c.textFaint, marginTop: 12 }}>
          <span>{post.date}</span>
          <span>{post.read}</span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SHARED UI: Logo Component
   ========================================================================== */

/**
 * Component HeaderLogo hiển thị biểu tượng thương hiệu của trang Blog (PhucDev).
 * Chứa khối biểu tượng </> thiết kế gradient và tên Blog.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng chuyển trang (mặc định về trang chủ "home")
 * @returns {React.ReactElement} Biểu tượng Logo
 */
export function HeaderLogo({ go }) {
  return (
    <div onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
      {/* Khối vuông bo góc biểu tượng code </> thiết kế gradient nổi bật */}
      <div style={{
        width: 38, height: 38, borderRadius: 10,
        background: "linear-gradient(135deg, #3b6bff, #7c3aed)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 12px rgba(59,107,255,0.25)"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      </div>
      {/* Tên Blog hiển thị kế bên */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#ffffff", lineHeight: 1.1, fontFamily: "'Inter', sans-serif" }}>PhucDev</span>
        <span style={{ fontSize: 9, fontWeight: 700, color: "#8f9bba", letterSpacing: "1.5px", marginTop: 2 }}>TECH BLOG</span>
      </div>
    </div>
  );
}

/**
 * Component GithubIcon - Biểu tượng Github dạng SVG.
 */
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8f9bba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/**
 * Component FacebookIcon - Biểu tượng Facebook dạng SVG.
 */
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8f9bba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

/**
 * Component LinkedinIcon - Biểu tượng Linkedin dạng SVG.
 */
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8f9bba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Component MailIcon - Biểu tượng Hòm thư điện tử dạng SVG.
 */
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8f9bba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

/**
 * Component MapPinIcon - Biểu tượng định vị vị trí địa lý dạng SVG.
 */
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8f9bba" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/**
 * Component CodeIcon - Icon code </> nhỏ màu xám dùng ở Footer.
 */
const CodeIcon = ({ color }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

/**
 * Component CpuIcon - Icon vi mạch CPU nhỏ dùng ở Footer.
 */
const CpuIcon = ({ color }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
  </svg>
);

/**
 * Component ShieldIcon - Icon khiên bảo mật nhỏ dùng ở Footer.
 */
const ShieldIcon = ({ color }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

/**
 * Component TerminalIcon - Icon màn hình dòng lệnh nhỏ dùng ở Footer.
 */
const TerminalIcon = ({ color }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

/**
 * Hàm helper tự động gán icon SVG phù hợp hiển thị bên cạnh tên danh mục ở phần Footer.
 * 
 * @param {string} name - Tên danh mục
 * @param {string} color - Mã màu sắc cho icon
 * @returns {React.ReactElement} Component SVG Icon phù hợp
 */
function getFooterCategoryIcon(name, color) {
  const lower = name.toLowerCase();
  if (lower.includes("web") || lower.includes("lập trình") || lower.includes("code")) {
    return <CodeIcon color={color} />;
  }
  if (lower.includes("ai") || lower.includes("machine")) {
    return <CpuIcon color={color} />;
  }
  if (lower.includes("security") || lower.includes("bảo mật") || lower.includes("an ninh")) {
    return <ShieldIcon color={color} />;
  }
  return <TerminalIcon color={color} />;
}

/* ==========================================================================
   COMPONENT: NavBar — thanh điều hướng Header (Nền tối theo hình)
   ========================================================================== */

/**
 * Component NavBar đại diện cho thanh điều hướng trên cùng (Header) của ứng dụng.
 * Quản lý trạng thái đóng/mở thanh tìm kiếm, cập nhật từ khóa tìm kiếm khi bấm Enter,
 * và hiển thị menu đăng nhập/thông tin tài khoản kèm avatar.
 *
 * @component
 * @param {object} props
 * @param {string} props.page - Tên trang hiện tại đang hoạt động để làm nổi bật item menu (active state)
 * @param {function} props.go - Hàm điều hướng trang
 * @param {function} props.onOpenLogin - Hàm mở modal đăng nhập
 * @param {function} props.onSearch - Hàm callback xử lý khi người dùng gửi từ khóa tìm kiếm
 * @param {object} props.currentUser - Dữ liệu người dùng hiện tại đang đăng nhập
 * @param {function} props.onLogout - Hàm callback xử lý đăng xuất
 * @returns {React.ReactElement} Thanh điều hướng Header
 */
export function NavBar({ page, go, onOpenLogin, onSearch, currentUser, onLogout }) {
  // State quản lý giá trị nhập trong ô tìm kiếm của Header
  const [searchVal, setSearchVal] = useState("");
  // State quản lý trạng thái ẩn/hiện ô nhập tìm kiếm
  const [showSearchInput, setShowSearchInput] = useState(false);

  // Mảng các item điều hướng chính trên Menu
  const navItems = [
    { key: "home", label: "Home" },
    { key: "blog", label: "Blog" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" },
  ];

  /**
   * Xử lý tìm kiếm khi người dùng ấn Enter.
   * Kích hoạt hàm callback onSearch của cha và làm sạch ô nhập.
   *
   * @param {React.KeyboardEvent} e - Sự kiện bàn phím
   */
  const handleSearch = (e) => {
    if (e.key === "Enter" && searchVal.trim()) {
      onSearch?.(searchVal.trim());
      setSearchVal("");
    }
  };

  return (
    // Header có nền tối (#12172e), cố định ở vị trí trên cùng (sticky)
    <header style={{
      background: "#12172e", // Nền tối đặc trưng của ảnh 1
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      position: "sticky", top: 0, zIndex: 50,
      width: "100%", padding: "0 20px", boxSizing: "border-box"
    }}>
      {/* Wrapper giới hạn chiều rộng tối đa 1180px, căn giữa và chia đều khoảng cách các phần tử con */}
      <div style={{
        maxWidth: 1180, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
        width: "100%"
      }}>
        {/* Logo */}
        <HeaderLogo go={go} />

        {/* Menu ở giữa */}
        <nav style={{ display: "flex", gap: 32, height: "100%", alignItems: "center" }}>
          {navItems.map(item => {
            const active = page === item.key;
            return (
              <div
                key={item.key}
                onClick={() => go(item.key)}
                style={{
                  height: "100%", display: "flex", alignItems: "center",
                  fontSize: 15, cursor: "pointer", fontWeight: 600,
                  color: active ? "#3b6bff" : "#8f9bba",
                  // Kẻ viền màu xanh dưới chân mục menu đang hoạt động (active)
                  borderBottom: active ? "2.5px solid #3b6bff" : "2.5px solid transparent",
                  transition: "all 0.2s ease-in-out",
                  boxSizing: "border-box",
                  padding: "20px 4px 17.5px"
                }}
              >
                {item.label}
              </div>
            );
          })}
        </nav>

        {/* Kính lúp Tìm kiếm + Biểu tượng Mặt trăng + Nút Đăng nhập / Avatar tài khoản */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {showSearchInput ? (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: 20,
              padding: "6px 12px",
              boxSizing: "border-box"
            }}>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchVal.trim()) {
                    onSearch?.(searchVal.trim());
                    setSearchVal("");
                    setShowSearchInput(false);
                  }
                }}
                // Tự động đóng ô nhập liệu sau 200ms khi người dùng click ra ngoài (blur)
                onBlur={() => {
                  setTimeout(() => setShowSearchInput(false), 200);
                }}
                placeholder="Tìm kiếm..."
                autoFocus // Tự động focus con trỏ chuột vào input ngay khi mở
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#fff",
                  fontSize: 13,
                  width: 140,
                }}
              />
              <Search
                size={16}
                color="#8f9bba"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (searchVal.trim()) {
                    onSearch?.(searchVal.trim());
                    setSearchVal("");
                    setShowSearchInput(false);
                  }
                }}
              />
            </div>
          ) : (
            <Search
              size={18}
              color="#8f9bba"
              style={{ cursor: "pointer" }}
              onClick={() => setShowSearchInput(true)}
            />
          )}
          {/* Biểu tượng mặt trăng (Darkmode) */}
          <Moon size={18} color="#8f9bba" style={{ cursor: "pointer" }} />
          
          {/* Hiển thị Avatar + lời chào nếu đã đăng nhập, ngược lại hiện nút Đăng nhập dạng Outline */}
          {currentUser ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* Avatar tròn chứa chữ cái đầu tiên của Username - Click để chuyển sang trang cá nhân (profile) */}
              <div
                onClick={() => go("profile")}
                title="Thông tin cá nhân"
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "linear-gradient(135deg, #3b6bff, #7c3aed)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", fontSize: 14, fontWeight: 700, color: "#fff",
                  fontFamily: "'Inter', sans-serif",
                  boxShadow: "0 2px 10px rgba(59,107,255,0.3)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  flexShrink: 0,
                }}
                // Hiệu ứng phóng to nhẹ khi hover
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(59,107,255,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(59,107,255,0.3)"; }}
              >
                {currentUser.username?.charAt(0).toUpperCase() || "U"}
              </div>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#fff" }}>Hi, {currentUser.username}</span>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              style={{
                background: "transparent", color: "#fff", border: "1px solid rgba(255, 255, 255, 0.15)", borderRadius: 10,
                padding: "8px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer",
                transition: "border 0.2s ease"
              }}
            >
              Đăng nhập
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

/* ==========================================================================
   COMPONENT: Footer — chân trang (Nền tối & 4 cột theo hình)
   ========================================================================== */

/**
 * Component Footer hiển thị chân trang web.
 * Bố cục được chia thành 4 cột gồm: Giới thiệu blog + Social icon, Menu điều hướng,
 * Danh mục bài viết nổi bật, và Thông tin liên hệ trực tiếp.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng chuyển trang
 * @param {Array} props.categories - Danh sách danh mục để render cột danh mục gợi ý
 * @returns {React.ReactElement} Chân trang Footer
 */
export function Footer({ go, categories = [] }) {
  return (
    <footer style={{
      background: "#0c102b", // Nền tối như ảnh 2
      borderTop: "1px solid rgba(255, 255, 255, 0.06)", 
      marginTop: 60, padding: "52px 20px 24px",
      width: "100%", boxSizing: "border-box"
    }}>
      {/* Lưới Grid 4 cột chính tự động co giãn tùy theo độ rộng màn hình */}
      <div style={{
        maxWidth: 1180, margin: "0 auto", display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 40, paddingBottom: 40, width: "100%"
      }}>
        {/* CỘT 1: THÔNG TIN TỔNG QUAN BLOG & SOCIAL CHIA SẺ */}
        <div>
          <HeaderLogo go={go} />
          <div style={{ fontSize: 13.5, color: "#8f9bba", margin: "18px 0 20px", lineHeight: "1.6", maxWidth: 280 }}>
            Blog cá nhân chia sẻ kiến thức về lập trình, AI và an ninh mạng.
          </div>
          {/* Hàng chứa các nút biểu tượng mạng xã hội (Github, Facebook, Linkedin, Mail) */}
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
              <GithubIcon />
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
              <FacebookIcon />
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
              <LinkedinIcon />
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(255,255,255,0.02)" }}>
              <MailIcon />
            </div>
          </div>
        </div>

        {/* CỘT 2: MENU ĐIỀU HƯỚNG NHANH */}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 20 }}>Điều hướng</div>
          {["home", "blog", "about", "contact"].map(key => (
            <div 
              key={key} 
              onClick={() => go(key)} 
              style={{ fontSize: 13.5, color: "#8f9bba", cursor: "pointer", marginBottom: 12, display: "block", transition: "color 0.2s" }}
            >
              {key === "home" ? "Home" : key === "blog" ? "Blog" : key === "about" ? "About" : "Contact"}
            </div>
          ))}
        </div>

        {/* CỘT 3: DANH SÁCH DANH MỤC NỔI BẬT KÈM ICON */}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 20 }}>Danh mục</div>
          {/* Hiển thị tối đa 5 danh mục đầu tiên */}
          {categories.slice(0, 5).map(cat => (
            <div 
              key={cat.name} 
              onClick={() => go("blog", cat.name)} // Click vào chuyển hướng đến trang Blog lọc theo danh mục tương ứng
              style={{ display: "flex", alignItems: "center", fontSize: 13.5, color: "#8f9bba", marginBottom: 12, cursor: "pointer" }}
            >
              {getFooterCategoryIcon(cat.name, cat.color || "#3b6bff")}
              {cat.name}
            </div>
          ))}
        </div>

        {/* CỘT 4: THÔNG TIN LIÊN HỆ */}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 20 }}>Liên hệ</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#8f9bba", marginBottom: 12 }}>
            <MailIcon />
            <span>phucdev@gmail.com</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#8f9bba" }}>
            <MapPinIcon />
            <span>Việt Nam</span>
          </div>
        </div>
      </div>

      {/* DÒNG BẢN QUYỀN (COPYRIGHT) */}
      <div style={{
        maxWidth: 1180, margin: "0 auto", borderTop: "1px solid rgba(255, 255, 255, 0.06)",
        paddingTop: 20, textAlign: "center", fontSize: 12.5, color: "#8f9bba", width: "100%"
      }}>
        © 2024 PhucDev. All rights reserved.
      </div>
    </footer>
  );
}

/* ==========================================================================
   COMPONENT: Login / Signup Modals — Hộp thoại đăng nhập / đăng ký
   ========================================================================== */

/**
 * Component LoginModal hoạt động như một Wrapper overlay mờ,
 * chứa form đăng nhập LoginForm được import từ tệp Register.jsx.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm đóng hộp thoại
 * @param {function} props.onSwitchToSignup - Hàm chuyển đổi nhanh sang form đăng ký
 * @param {function} props.onLoginSuccess - Hàm callback kích hoạt khi đăng nhập thành công
 * @returns {React.ReactElement} Hộp thoại Đăng nhập
 */
export function LoginModal({ onClose, onSwitchToSignup, onLoginSuccess }) {
  return (
    // Overlay phủ mờ toàn màn hình, hỗ trợ cuộn nếu form dài
    <div onClick={onClose} style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(10,14,39,0.55)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto"
    }}>
      {/* Gọi LoginForm từ file riêng biệt vào đây */}
      <LoginForm onClose={onClose} onSwitchToSignup={onSwitchToSignup} onLoginSuccess={onLoginSuccess} />
    </div>
  );
}

/**
 * Component SignupModal hoạt động như một Wrapper overlay mờ,
 * chứa form đăng ký SignupForm được import từ tệp Register.jsx.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm đóng hộp thoại đăng ký
 * @returns {React.ReactElement} Hộp thoại Đăng ký
 */
export function SignupModal({ onClose }) {
  return (
    // Overlay phủ mờ toàn màn hình, hỗ trợ cuộn nếu form dài
    <div onClick={onClose} style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(10,14,39,0.55)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto"
    }}>
      {/* Gọi SignupForm từ file riêng biệt vào đây */}
      <SignupForm onClose={onClose} />
    </div>
  );
}