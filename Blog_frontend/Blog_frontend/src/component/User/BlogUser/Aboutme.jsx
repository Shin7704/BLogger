import React from "react";
import { Code2, Terminal, Cpu } from "lucide-react";
import { c } from "./constantsUser";

/**
 * Component AboutPage hiển thị trang giới thiệu bản thân của tác giả (Phúc).
 * Bao gồm lời chào, mô tả ngắn gọn về định hướng phát triển và các icon công nghệ tượng trưng.
 * 
 * @component
 * @returns {React.ReactElement} Giao diện trang giới thiệu bản thân
 */
export default function AboutPage() {
  return (
    // Container chính căn giữa trang, giới hạn chiều rộng tối đa là 700px và padding xung quanh
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "36px 20px" }}>
      {/* Khung thẻ thông tin cá nhân (Card) với màu nền, viền và bo góc từ constantsUser */}
      <div style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32 }}>
        {/* Tiêu đề lời chào mừng nổi bật */}
        <div style={{ fontSize: 22, fontWeight: 800, color: c.text, marginBottom: 12 }}>Xin chào, mình là Phúc 👋</div>
        
        {/* Đoạn văn giới thiệu ngắn về kỹ năng và sở thích chuyên môn */}
        <p style={{ color: c.textFaint, fontSize: 13.5, lineHeight: 1.8, marginBottom: 22 }}>
          Mình là lập trình viên đam mê công nghệ, thích chia sẻ kiến thức về lập trình, AI, bảo mật và an ninh mạng.
        </p>
        
        {/* Khu vực hiển thị danh sách các biểu tượng (Icon) công nghệ */}
        <div style={{ display: "flex", gap: 12 }}>
          {[Code2, Terminal, Cpu].map((Icon, i) => (
            // Mỗi biểu tượng được bọc trong một khối tròn/bo góc có nền và viền đồng nhất
            <div key={i} style={{ width: 46, height: 46, borderRadius: 12, background: c.cardAlt, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={20} color={c.blueLight} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}