import React from "react";
import { Mail, MapPin } from "lucide-react";

/**
 * Biểu tượng Github dưới dạng SVG Component.
 * 
 * @component
 * @param {object} props - Thuộc tính tùy biến SVG như size, color
 */
const Github = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/**
 * Biểu tượng Linkedin dưới dạng SVG Component.
 * 
 * @component
 * @param {object} props - Thuộc tính tùy biến SVG như size, color
 */
const Linkedin = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import { c } from "./constantsUser";
import ContactForm from "./ContactForm"; // Import Form mới tách

/**
 * Component ContactPage hiển thị trang thông tin liên hệ của tác giả.
 * Bao gồm các thẻ chứa kênh liên lạc (Email, Địa chỉ, Github, Linkedin) và một Form gửi ý kiến/phản hồi.
 * 
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng trang
 * @param {object} props.currentUser - Thông tin tài khoản người dùng hiện tại đang đăng nhập
 * @returns {React.ReactElement} Giao diện trang liên hệ
 */
export default function ContactPage({ go, currentUser }) {
  return (
    // Container bao bọc toàn bộ trang liên hệ, căn giữa với độ rộng tối đa 1180px
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "36px 20px" }}>
      {/* Phần tiêu đề giới thiệu căn giữa */}
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: c.text }}>Liên hệ với mình</div>
        <div style={{ color: c.textFaint, fontSize: 14, marginTop: 6 }}>Bạn có câu hỏi hoặc muốn hợp tác? Hãy gửi tin nhắn cho mình nhé!</div>
      </div>
      
      {/* Sử dụng CSS Grid tạo bố cục 2 cột (hoặc 1 cột nếu màn hình nhỏ) tự động co giãn */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {/* Cột trái: Hiển thị các khối kênh thông tin liên hệ */}
        <div>
          {[
            { icon: Mail, label: "Email", value: "phucdev@gmail.com" },
            { icon: MapPin, label: "Địa chỉ", value: "Việt Nam" },
            { icon: Github, label: "GitHub", value: "github.com/phucdev" },
            { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/phucdev" },
          ].map((row) => (
            // Thẻ Card thông tin liên hệ với style bo góc, màu nền card, viền card và flexbox căn giữa các item
            <div key={row.label} style={{ display: "flex", gap: 14, alignItems: "center", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: 16, marginBottom: 14 }}>
              {/* Khối nền tròn/bo góc nhẹ bao quanh biểu tượng icon */}
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${c.blue}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <row.icon size={17} color={c.blueLight} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: c.textFaint }}>{row.label}</div>
                <div style={{ fontSize: 13.5, color: c.text, fontWeight: 500 }}>{row.value}</div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Cột phải: Form nhập và gửi thông tin liên hệ/phản hồi */}
        <ContactForm currentUser={currentUser} />
      </div>
    </div>
  );
}