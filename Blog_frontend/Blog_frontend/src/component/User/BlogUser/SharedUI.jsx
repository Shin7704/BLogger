import React, { useState } from "react";
import { Search, Moon } from "lucide-react";
import { c, dk, cats } from "./constants";
// Import các Form vừa được tách riêng ra
import { LoginForm, SignupForm } from "./Register";

// ... Các component Logo, Tag, PostCard giữ nguyên ...

/**
 * Component LoginModal đóng vai trò là hộp thoại (Modal popup overlay) bao quanh LoginForm.
 * Click vào vùng nền tối bên ngoài sẽ kích hoạt sự kiện đóng Modal.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm đóng modal
 * @param {function} props.onSwitchToSignup - Hàm chuyển đổi sang modal đăng ký
 * @returns {React.ReactElement} Modal đăng nhập với overlay nền tối mờ
 */
export function LoginModal({ onClose, onSwitchToSignup }) {
  return (
    // Overlay nền tối phủ toàn màn hình (fixed position), z-index 100 và căn giữa nội dung
    <div onClick={onClose} style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(10,14,39,0.55)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto"
    }}>
      {/* Gọi LoginForm từ file riêng biệt vào đây */}
      <LoginForm onClose={onClose} onSwitchToSignup={onSwitchToSignup} />
    </div>
  );
}

/**
 * Component SignupModal đóng vai trò là hộp thoại (Modal popup overlay) bao quanh SignupForm.
 * Click vào vùng nền tối bên ngoài sẽ kích hoạt sự kiện đóng Modal.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm đóng modal
 * @returns {React.ReactElement} Modal đăng ký với overlay nền tối mờ
 */
export function SignupModal({ onClose }) {
  return (
    // Overlay nền tối phủ toàn màn hình (fixed position), z-index 100 và căn giữa nội dung
    <div onClick={onClose} style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(10,14,39,0.55)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto"
    }}>
      {/* Gọi SignupForm từ file riêng biệt vào đây */}
      <SignupForm onClose={onClose} />
    </div>
  );
}

// ... Component NavBar và Footer giữ nguyên ...