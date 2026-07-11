import React, { useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight, Code2, Copy, Check, ThumbsUp, MessageCircle, Link2, Terminal, Cpu, Shield } from "lucide-react";

/**
 * Định dạng nội dung bài viết từ dạng text thuần sang HTML có cấu trúc.
 * Nếu văn bản đã có sẵn các thẻ HTML như <p>, <ul>, hoặc <br, hàm sẽ trả về văn bản gốc.
 * Nếu không, hàm tự động chuyển đổi các dòng bắt đầu bằng dấu đầu dòng thành thẻ danh sách <ul>/<li>
 * và các dòng khác thành thẻ đoạn văn <p>.
 *
 * @param {string} text - Nội dung thô cần định dạng
 * @returns {string} Nội dung HTML sau khi đã định dạng
 */
function formatPostContent(text) {
  if (!text) return "";
  // Nếu đã có cấu trúc HTML sẵn thì render luôn
  if (text.includes("<p>") || text.includes("<ul>") || text.includes("<br")) {
    return text;
  }
  
  const lines = text.split("\n");
  let inList = false;
  let html = [];
  
  for (let line of lines) {
    // Kiểm tra xem dòng có phải là một bullet point hay không (bắt đầu bằng *, -, •, hoặc + theo sau là khoảng trắng)
    const bulletMatch = line.match(/^(\s*)[*•\-+]\s+(.*)$/);
    if (bulletMatch) {
      if (!inList) {
        // Mở thẻ danh sách không thứ tự với CSS inline style
        html.push('<ul style="list-style-type: disc; margin-left: 24px; margin-bottom: 14px; padding-left: 0;">');
        inList = true;
      }
      // Thêm thẻ mục danh sách với style cụ thể
      html.push(`<li style="margin-bottom: 6px; color: inherit; line-height: 1.7;">${bulletMatch[2]}</li>`);
    } else {
      if (inList) {
        // Đóng thẻ danh sách khi dòng hiện tại không còn là bullet point
        html.push('</ul>');
        inList = false;
      }
      // Xử lý dòng trống hoặc dòng văn bản bình thường
      if (line.trim() === "") {
        html.push('<div style="height: 12px;"></div>');
      } else {
        html.push(`<p style="margin-bottom: 12px; line-height: 1.8;">${line}</p>`);
      }
    }
  }
  
  if (inList) {
    html.push('</ul>');
  }
  
  return html.join("\n");
}

/**
 * Biểu tượng Github dưới dạng SVG Component.
 *
 * @component
 * @param {object} props - Các thuộc tính tùy biến SVG như kích thước (size), màu sắc (color)
 */
const Github = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/**
 * Biểu tượng Facebook dưới dạng SVG Component.
 *
 * @component
 * @param {object} props - Các thuộc tính tùy biến SVG
 */
const Facebook = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

/**
 * Biểu tượng Linkedin dưới dạng SVG Component.
 *
 * @component
 * @param {object} props - Các thuộc tính tùy biến SVG
 */
const Linkedin = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import { c } from "./constantsUser";
import { PostCard, Tag } from "./SharedUIUser";
import { userApi } from "./apiUser";

/* ==========================================================================
   1. COMPONENT: DANH SÁCH BÀI VIẾT (BLOG PAGE)
   ========================================================================== */

/**
 * Component BlogPage hiển thị danh sách tất cả các bài viết kèm bộ lọc danh mục và ô tìm kiếm.
 * Hỗ trợ phân trang và cập nhật kết quả lọc theo thời gian thực.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng chuyển trang của ứng dụng
 * @param {string} props.initialFilter - Danh mục lọc mặc định ban đầu
 * @param {string} props.initialSearch - Từ khóa tìm kiếm mặc định ban đầu
 * @param {Array} props.posts - Danh sách toàn bộ các bài viết
 * @param {Array} props.categories - Danh sách các danh mục bài viết
 */
export function BlogPage({ go, initialFilter, initialSearch, posts = [], categories = [] }) {
  // State quản lý danh mục đang được lọc hoạt động
  const [active, setActive] = useState(initialFilter || "Tất cả");
  // State quản lý trang hiện tại phục vụ phân trang
  const [currentPage, setCurrentPage] = useState(1);
  // State quản lý từ khóa tìm kiếm trong ô nhập liệu
  const [search, setSearch] = useState(initialSearch || "");
  
  // Chuẩn hóa từ khóa tìm kiếm (xóa khoảng trắng thừa và chuyển về chữ thường)
  const keyword = search.trim().toLowerCase();

  // Khởi tạo mảng bộ lọc gồm "Tất cả" và tên các danh mục từ database
  const filters = ["Tất cả", ...categories.map(c => c.name)];
  
  // Lọc danh sách bài viết dựa trên danh mục đã chọn và từ khóa tìm kiếm (tìm trong tiêu đề, trích dẫn ngắn, danh mục)
  const filteredPosts = posts
    .filter((p) => active === "Tất cả" || p.category === active)
    .filter((p) =>
      keyword === "" ||
      p.title.toLowerCase().includes(keyword) ||
      p.excerpt.toLowerCase().includes(keyword) ||
      p.category.toLowerCase().includes(keyword)
    );

  // Số lượng bài viết tối đa hiển thị trên một trang
  const postsPerPage = 6;
  // Tính tổng số trang (tối thiểu là 1 trang để tránh lỗi phân trang)
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage) || 1;
  // Tính chỉ số bắt đầu cắt mảng phục vụ hiển thị trang hiện tại
  const startIndex = (currentPage - 1) * postsPerPage;
  // Cắt mảng bài viết sau khi lọc để hiển thị riêng cho trang hiện tại
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  return (
    // Layout chính trang Blog có chiều rộng tối đa 1180px, căn giữa và padding
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 20px" }}>
      <div style={{ fontSize: 26, fontWeight: 800, color: c.text, marginBottom: 6 }}>Blog</div>
      <div style={{ color: c.textFaint, fontSize: 14, marginBottom: 22 }}>Chia sẻ kiến thức về lập trình, AI, bảo mật và công nghệ.</div>

      {/* Thanh công cụ tìm kiếm và lọc danh mục dạng Dropdown */}
      <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
        {/* Khung ô tìm kiếm chứa biểu tượng Search và Input */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: c.card, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px" }}>
          <Search size={15} color={c.textFaint} />
          <input
            value={search}
            // Khi thay đổi nội dung tìm kiếm, cập nhật state từ khóa và reset trang về trang 1
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            placeholder="Tìm kiếm bài viết..."
            style={{ background: "transparent", border: "none", outline: "none", color: c.text, fontSize: 13, width: "100%" }}
          />
        </div>
        
        {/* Dropdown Select để lọc nhanh danh mục */}
        <select 
          value={active} 
          // Khi chọn danh mục mới từ dropdown, cập nhật bộ lọc active và đưa về trang 1
          onChange={(e) => { setActive(e.target.value); setCurrentPage(1); }} 
          style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 8, padding: "0 14px", color: c.textDim, fontSize: 13 }}
        >
          {filters.map((f) => <option key={f} value={f}>{f === "Tất cả" ? "Danh mục: Tất cả" : f}</option>)}
        </select>
      </div>

      {/* Dãy các thẻ (Pill/Tag) bộ lọc danh mục trực quan */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        {filters.map((f) => (
          <div 
            key={f} 
            // Khi click vào thẻ danh mục, kích hoạt bộ lọc và đưa về trang 1
            onClick={() => { setActive(f); setCurrentPage(1); }} 
            style={{
              padding: "7px 16px", borderRadius: 20, fontSize: 13, cursor: "pointer", fontWeight: 500,
              background: active === f ? c.blue : c.card, color: active === f ? "#fff" : c.textDim,
              border: `1px solid ${active === f ? c.blue : c.border}`
            }}
          >
            {f}
          </div>
        ))}
      </div>

      {/* Hiển thị lưới danh sách các bài viết nếu có kết quả, ngược lại báo trống */}
      {paginatedPosts.length > 0 ? (
        <div className="post-grid-3">
          {paginatedPosts.map((p) => <PostCard key={p.id} post={p} go={go} />)}
        </div>
      ) : (
        <div style={{ textAlign: "center", color: c.textFaint, fontSize: 14, padding: "40px 0" }}>
          Không tìm thấy bài viết phù hợp.
        </div>
      )}

      {/* Giao diện nút phân trang (Chỉ hiển thị nếu tổng số trang lớn hơn 1) */}
      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 8, alignItems: "center" }}>
          {/* Nút quay lại trang trước */}
          <ChevronLeft 
            size={16} 
            color={currentPage > 1 ? c.textDim : c.textFaint} 
            style={{ cursor: currentPage > 1 ? "pointer" : "default" }} 
            onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          />
          {/* Render các ô số trang */}
          {Array.from({ length: totalPages }).map((_, idx) => {
            const n = idx + 1;
            return (
              <div 
                key={n} 
                onClick={() => setCurrentPage(n)} 
                style={{
                  width: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                  background: currentPage === n ? c.blue : c.card, color: currentPage === n ? "#fff" : c.textDim, fontSize: 13, cursor: "pointer",
                  border: `1px solid ${currentPage === n ? c.blue : c.border}`
                }}
              >
                {n}
              </div>
            );
          })}
          {/* Nút tiến tới trang sau */}
          <ChevronRight 
            size={16} 
            color={currentPage < totalPages ? c.textDim : c.textFaint} 
            style={{ cursor: currentPage < totalPages ? "pointer" : "default" }} 
            onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
          />
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   2. COMPONENT: CHI TIẾT BÀI VIẾT (BLOG DETAIL PAGE)
   ========================================================================== */

/**
 * Component BlogDetailPage hiển thị chi tiết nội dung của một bài viết cụ thể,
 * danh sách bình luận liên quan, form gửi bình luận mới và các bài viết gợi ý cùng danh mục.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng trang
 * @param {object} props.selectedPost - Đối tượng bài viết đang được chọn hiển thị chi tiết
 * @param {object} props.currentUser - Đối tượng người dùng hiện tại đang đăng nhập
 * @param {Array} props.posts - Danh sách toàn bộ các bài viết phục vụ gợi ý liên quan
 * @param {Array} props.categories - Danh sách danh mục hiển thị bên Sidebar
 */
export function BlogDetailPage({ go, selectedPost, currentUser, posts = [], categories = [] }) {
  // State quản lý trạng thái đã copy liên kết hay chưa (phục vụ chức năng chia sẻ)
  const [copied, setCopied] = useState(false);
  // State lưu trữ danh sách bình luận của bài viết này
  const [comments, setComments] = useState([]);
  // State quản lý nội dung của ô nhập bình luận mới
  const [newComment, setNewComment] = useState("");

  // Tự động tải lại bình luận khi bài viết được chọn thay đổi
  useEffect(() => {
    if (selectedPost) {
      loadComments();
    }
  }, [selectedPost]);

  /**
   * Gọi API lấy danh sách bình luận của bài viết hiện tại theo post ID.
   */
  const loadComments = async () => {
    try {
      const fetchedComments = await userApi.comments.getByPost(selectedPost.id);
      setComments(fetchedComments);
    } catch (e) {
      console.error("Lỗi khi tải bình luận:", e);
    }
  };

  /**
   * Xử lý gửi bình luận mới lên hệ thống.
   * Yêu cầu người dùng phải đăng nhập và nội dung bình luận không được rỗng.
   */
  const handleCommentSubmit = async () => {
    if (!currentUser) {
      alert("Bạn cần đăng nhập để gửi bình luận!");
      return;
    }
    if (!newComment.trim()) {
      alert("Vui lòng nhập nội dung bình luận!");
      return;
    }
    try {
      await userApi.comments.create(newComment.trim(), selectedPost.id);
      setNewComment(""); // Reset ô nhập liệu sau khi gửi thành công
      loadComments(); // Tải lại danh sách bình luận mới nhất
      alert("Gửi bình luận thành công!");
    } catch (e) {
      alert("Lỗi khi gửi bình luận: " + e.message);
    }
  };

  // Trường hợp không tìm thấy bài viết được chọn
  if (!selectedPost) {
    return (
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px", textAlign: "center", color: c.textDim }}>
        Không tìm thấy thông tin bài viết. Vui lòng quay lại trang <span onClick={() => go("blog")} style={{ color: c.blue, cursor: "pointer", textDecoration: "underline" }}>Blog</span>.
      </div>
    );
  }

  // Lọc ra các bài viết liên quan (cùng tag, khác bài hiện tại), lấy tối đa 3 bài
  const related = posts.filter(p => p.id !== selectedPost.id && p.tag === selectedPost.tag).slice(0, 3);
  // Lọc các danh mục còn lại không trùng với tag và category của bài viết hiện tại để hiển thị ở sidebar
  const remainingCategories = categories.filter(cat => cat.name !== selectedPost.tag && cat.name !== selectedPost.category);

  return (
    // Bố cục Flexbox hai cột: Cột trái nội dung chi tiết, cột phải Sidebar gợi ý
    <div style={{
      maxWidth: 1180, margin: "0 auto", padding: "24px 20px", display: "flex", flexWrap: "wrap", gap: 30
    }}>
      {/* CỘT NỘI DUNG CHÍNH (BÊN TRÁI) */}
      <div style={{ flex: "1 1 650px", minWidth: 0 }}>
        {/* Đường dẫn điều hướng Breadcrumb */}
        <div style={{ fontSize: 12, color: c.textFaint, marginBottom: 14, display: "flex", gap: 6, alignItems: "center" }}>
          <span onClick={() => go("home")} style={{ cursor: "pointer" }}>Home</span> <ChevronRight size={12} />
          <span onClick={() => go("blog")} style={{ cursor: "pointer" }}>Blog</span> <ChevronRight size={12} />
          <span style={{ color: c.textDim }}>{selectedPost.category}</span>
        </div>
        
        {/* Nhãn Tag của bài viết */}
        <div style={{ marginBottom: 10 }}><Tag color={selectedPost.tagColor}>{selectedPost.tag}</Tag></div>
        {/* Tiêu đề chính bài viết */}
        <h1 style={{ fontSize: 28, fontWeight: 800, color: c.text, marginBottom: 12, lineHeight: 1.3 }}>{selectedPost.title}</h1>
        {/* Meta thông tin: ngày đăng, thời gian đọc, tác giả */}
        <div style={{ display: "flex", gap: 16, fontSize: 13, color: c.textFaint, marginBottom: 20 }}>
          <span>{selectedPost.date}</span><span>{selectedPost.read}</span><span>{selectedPost.author}</span>
        </div>
        
        {/* Vùng hiển thị nội dung bài viết dạng HTML an toàn được format từ văn bản gốc */}
        <div 
          style={{ color: c.textDim, fontSize: 15, lineHeight: 1.8, marginBottom: 22 }}
          dangerouslySetInnerHTML={{ __html: formatPostContent(selectedPost.content) }}
        />

        {/* Thanh tương tác nhanh: Thích, Bình luận, Chia sẻ mạng xã hội */}
        <div style={{ display: "flex", gap: 12, marginBottom: 26, borderTop: `1px solid ${c.border}`, paddingTop: 20 }}>
          {[ThumbsUp, MessageCircle, Github, Facebook, Linkedin, Link2].map((Icon, i) => (
            <div key={i} style={{ width: 32, height: 32, borderRadius: 8, background: c.card, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Icon size={14} color={c.textDim} />
            </div>
          ))}
        </div>

        {/* PHẦN BÌNH LUẬN */}
        <div style={{ fontWeight: 700, color: c.text, marginBottom: 14 }}>Bình luận ({comments.length})</div>
        {comments.map((com) => (
          // Khối giao diện hiển thị từng bình luận đơn lẻ
          <div key={com.id} style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: 14, marginBottom: 14, display: "flex", gap: 10 }}>
            {/* Ảnh đại diện chữ cái đầu của Username */}
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: c.blue, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 600 }}>
              {(com.username || "A").charAt(0).toUpperCase()}
            </div>
            {/* Nội dung bình luận */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600, color: c.text, fontSize: 13 }}>{com.username || "Ẩn danh"}</span>
                <span style={{ color: c.textFaint, fontSize: 11 }}>{com.createdAt ? new Date(com.createdAt).toLocaleDateString("vi-VN") : "Chưa rõ"}</span>
              </div>
              <div style={{ color: c.textDim, fontSize: 13, marginTop: 4 }}>{com.content}</div>
            </div>
          </div>
        ))}

        {/* Form nhập bình luận mới */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <input 
            value={newComment} 
            onChange={e => setNewComment(e.target.value)} 
            placeholder={currentUser ? "Viết bình luận của bạn..." : "Đăng nhập để viết bình luận..."} 
            disabled={!currentUser}
            style={{ flex: 1, background: c.card, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", color: c.text, fontSize: 13, outline: "none" }} 
            // Cho phép nhấn Enter để gửi bình luận nhanh
            onKeyDown={e => e.key === 'Enter' && handleCommentSubmit()}
          />
          <button 
            onClick={handleCommentSubmit}
            disabled={!currentUser}
            style={{ background: currentUser ? c.blue : c.textFaint, color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: currentUser ? "pointer" : "default" }}
          >
            Gửi bình luận
          </button>
        </div>
      </div>

      {/* CỘT SIDEBAR GỢI Ý (BÊN PHẢI) */}
      <div style={{ width: "100%", maxWidth: "280px", flex: "1 1 280px" }}>
        <div style={{ fontWeight: 700, color: c.text, marginBottom: 14, fontSize: 14 }}>Bài viết liên quan</div>
        {/* Danh sách bài viết liên quan cùng tag */}
        {related.map((p) => (
          <div key={p.id} onClick={() => go("blog-detail", null, p)} style={{ display: "flex", gap: 10, marginBottom: 16, cursor: "pointer" }}>
            <div style={{ width: 52, height: 52, borderRadius: 8, background: `${p.tagColor}22`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Code2 size={20} color={p.tagColor} />
            </div>
            <div>
              <div style={{ fontSize: 12.5, color: c.text, lineHeight: 1.4, marginBottom: 4 }}>{p.title}</div>
              <div style={{ fontSize: 11, color: c.textFaint }}>{p.date}</div>
            </div>
          </div>
        ))}
        
        {/* Danh sách các danh mục khác */}
        <div style={{ fontWeight: 700, color: c.text, margin: "22px 0 12px", fontSize: 14 }}>Danh mục</div>
        {remainingCategories.map((cat) => (
          <div key={cat.name} onClick={() => go("blog", cat.name)} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: c.textDim, marginBottom: 10, cursor: "pointer" }}>
            <span>{cat.name}</span><span style={{ color: c.textFaint }}>({cat.count})</span>
          </div>
        ))}
      </div>
    </div>
  );
}