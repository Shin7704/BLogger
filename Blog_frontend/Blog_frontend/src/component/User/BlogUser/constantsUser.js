import { Code2, Cpu, Shield, Terminal, Lock } from "lucide-react";

/**
 * Bảng màu sắc cho Chế độ Sáng (Light Mode) của giao diện người dùng.
 * Định nghĩa các tông màu nền, thẻ, viền và chữ.
 */
export const c = {
  bg: "#ffffff",            // Màu nền chính
  bgAlt: "#f6f7fb",         // Màu nền phụ/thay thế
  card: "#f8f9fc",          // Màu nền thẻ (card)
  cardAlt: "#eef0f7",       // Màu nền thẻ phụ
  border: "#e4e7f2",        // Màu viền thẻ/phần tử
  borderLight: "#d6dae9",   // Màu viền nhạt
  text: "#12172e",          // Màu chữ chính (đậm)
  textDim: "#565d80",       // Màu chữ phụ (vừa)
  textFaint: "#8a90ad",     // Màu chữ mờ (nhạt)
  blue: "#3b6bff",          // Màu xanh dương thương hiệu
  blueLight: "#3b6bff",     // Màu xanh dương nhạt
  blueGlow: "rgba(59,107,255,0.20)", // Hiệu ứng bóng đổ phát sáng xanh
  green: "#16a34a",         // Màu xanh lá cây (cho thông báo thành công)
  purple: "#7c3aed",        // Màu tím nổi bật
};

/**
 * Bảng màu sắc cho Chế độ Tối (Dark Mode) của giao diện người dùng.
 */
export const dk = {
  bg: "#0a0e27",            // Màu nền tối chính
  bgAlt: "#0c1030",         // Màu nền tối phụ
  card: "#111530",          // Màu nền thẻ tối
  border: "#232a52",        // Màu viền thẻ tối
  text: "#eef0fa",          // Màu chữ sáng chính
  textDim: "#9aa1c9",       // Màu chữ sáng phụ
  textFaint: "#6b7299",     // Màu chữ sáng mờ
};

/**
 * Danh sách bộ lọc danh mục mặc định hiển thị trên giao diện thanh lọc bài viết (User).
 */
export const filters = ["Tất cả", "Web", "AI", "Cyber Security", "Linux", "Programming"];