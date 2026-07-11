import React from "react";
import { ArrowRight, Mail, Code2, Cpu, Shield, Terminal } from "lucide-react";
import { c } from "./constantsUser";
import { PostCard } from "./SharedUIUser";
import ContactForm from "./ContactForm"; // Import Form mới tách

/**
 * Hàm helper tự động gán Lucide Icon tương ứng dựa trên tên danh mục.
 * Trả về Code2 cho lập trình, Cpu cho AI, Shield cho bảo mật và Terminal cho các danh mục còn lại.
 *
 * @param {string} name - Tên danh mục từ database
 * @returns {React.Component} Component Icon Lucide phù hợp
 */
function getCategoryIcon(name) {
  const lower = name.toLowerCase();
  if (lower.includes("web") || lower.includes("lập trình") || lower.includes("code")) return Code2;
  if (lower.includes("ai") || lower.includes("machine") || lower.includes("intelligence") || lower.includes("trí tuệ")) return Cpu;
  if (lower.includes("cyber") || lower.includes("security") || lower.includes("bảo mật")) return Shield;
  return Terminal;
}

/**
 * Component HomePage hiển thị trang chủ của Blog phía người dùng.
 * Bao gồm lưới danh mục, danh sách bài viết mới nhất và form đóng góp ý kiến.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng chuyển trang
 * @param {Array} props.posts - Danh sách toàn bộ bài viết
 * @param {Array} props.categories - Danh sách danh mục
 * @param {object} props.currentUser - Người dùng hiện tại đang đăng nhập
 * @returns {React.ReactElement} Giao diện trang chủ
 */
export default function HomePage({ go, posts = [], categories = [], currentUser }) {
  return (
    <div>
      {/* Container chính căn giữa trang và giới hạn chiều rộng 1180px */}
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 20px" }}>
        
        {/* KHU VỰC DANH MỤC (CATEGORIES) */}
        <div style={{ fontSize: 17, fontWeight: 700, color: c.text, marginBottom: 16 }}>Danh mục</div>
        {/* category-grid là class CSS định nghĩa grid layout co giãn cho các ô danh mục */}
        <div className="category-grid">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.name);
            return (
              <div 
                key={cat.name} 
                onClick={() => go("blog", cat.name)} // Click vào danh mục sẽ chuyển sang trang Blog lọc theo danh mục đó
                style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "18px 14px", cursor: "pointer" }}
              >
                {/* Khối tròn bao quanh icon với màu nền mờ được tạo động từ mã màu của danh mục */}
                <div style={{ width: 38, height: 38, borderRadius: 10, background: `${cat.color}22`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                  <Icon size={18} color={cat.color} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: c.textFaint }}>{cat.count} bài viết</div>
              </div>
            );
          })}
        </div>

        {/* KHU VỰC BÀI VIẾT MỚI (LATEST POSTS) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: c.text }}>Bài viết mới</div>
          {/* Nút xem tất cả bài viết */}
          <div onClick={() => go("blog")} style={{ fontSize: 13, color: c.blueLight, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            Xem tất cả bài viết <ArrowRight size={14} />
          </div>
        </div>
        {/* post-grid-4 là class CSS hiển thị lưới 4 cột bài viết */}
        <div className="post-grid-4">
          {/* Chỉ hiển thị tối đa 4 bài viết mới nhất (slice từ index 0 đến 4) */}
          {posts.slice(0, 4).map((p) => <PostCard key={p.id} post={p} go={go} />)}
        </div>

        {/* KHU VỰC FORM Ý KIẾN / ĐÓNG GÓP (FEEDBACK SECTION) */}
        <div style={{
          background: `linear-gradient(120deg, ${c.card}, ${c.cardAlt})`, border: `1px solid ${c.border}`,
          borderRadius: 16, padding: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, alignItems: "start"
        }}>
          {/* Cột trái: Lời giới thiệu, kêu gọi đóng góp */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: `${c.blue}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Mail size={20} color={c.blueLight} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: c.text }}>Đóng góp ý kiến</div>
            </div>
            <p style={{ color: c.textFaint, fontSize: 15.5, lineHeight: 1.7, margin: 0 }}>
              Bạn có muốn chia sẻ hay có gì muốn đóng góp cho mình ko . Hãy gửi cho mình bằng cách điền form hoặc đăng ký nha
            </p>
          </div>
          {/* Cột phải: Form thu nhỏ (isMini={true}) */}
          <div>
            <ContactForm isMini={true} currentUser={currentUser} />
          </div>
        </div>
      </div>
    </div>
  );
}