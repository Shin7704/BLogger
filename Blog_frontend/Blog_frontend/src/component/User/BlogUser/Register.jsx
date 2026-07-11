import React, { useState } from "react";
import { X } from "lucide-react";
import { c } from "./constantsUser";
import { userApi } from "./apiUser";

/**
 * Component LoginForm hiển thị form đăng nhập tài khoản.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm callback đóng popup modal
 * @param {function} props.onSwitchToSignup - Hàm callback chuyển đổi sang giao diện đăng ký
 * @param {function} props.onLoginSuccess - Hàm callback khi đăng nhập thành công, nhận đối tượng user làm tham số
 * @returns {React.ReactElement} Form đăng nhập
 */
export function LoginForm({ onClose, onSwitchToSignup, onLoginSuccess }) {
  // State quản lý giá trị của trường Tên đăng nhập
  const [username, setUsername] = useState("");
  // State quản lý giá trị của trường Mật khẩu
  const [password, setPassword] = useState("");
  // State lưu trữ và hiển thị thông điệp lỗi validation hoặc lỗi đăng nhập từ API
  const [error, setError] = useState("");

  /**
   * Xử lý gửi thông tin đăng nhập lên server qua API.
   * Kiểm tra thông tin rỗng và gọi API auth.login.
   */
  const handleLogin = async () => {
    setError(""); // Xóa thông điệp lỗi trước đó
    if (!username.trim() || !password.trim()) {
      setError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");
      return;
    }
    try {
      // Gọi API đăng nhập từ apiUser
      const user = await userApi.auth.login(username.trim(), password.trim());
      alert("Đăng nhập thành công!");
      onLoginSuccess?.(user); // Kích hoạt callback báo đăng nhập thành công
    } catch (e) {
      setError(e.message || "Tên đăng nhập hoặc mật khẩu không chính xác.");
    }
  };

  return (
    // Box modal màu nền trắng, góc bo 16px, đổ bóng đậm nhạt nổi trên overlay nền tối
    <div onClick={(e) => e.stopPropagation()} style={{
      background: "#ffffff", borderRadius: 16, width: "100%", maxWidth: 420, margin: "auto",
      boxShadow: "0 20px 60px rgba(0,0,0,0.35)", overflow: "hidden"
    }}>
      {/* Header của Modal đăng nhập */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #eceef5" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#12172e" }}>Đăng nhập</div>
        {/* Nút X để đóng modal */}
        <X size={20} color="#888ea8" style={{ cursor: "pointer" }} onClick={onClose} />
      </div>

      {/* Body chứa Form nhập liệu */}
      <div style={{ padding: "22px 24px" }}>
        {/* Box thông báo lỗi màu đỏ */}
        {error && (
          <div style={{ color: "#dc2626", background: "#fdeaea", padding: 10, borderRadius: 8, fontSize: 12.5, marginBottom: 14 }}>
            {error}
          </div>
        )}
        
        {/* Input Tên đăng nhập */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Tên đăng nhập</div>
        <input 
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Nhập tên đăng nhập" 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none", marginBottom: 18
          }} 
        />

        {/* Input Mật khẩu */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Mật khẩu</div>
        <input 
          type="password" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu" 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none", marginBottom: 14
          }} 
          // Cho phép ấn phím Enter để kích hoạt đăng nhập nhanh
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        {/* Link chuyển đổi sang Form đăng ký */}
        <div style={{ fontSize: 13, color: "#565d80" }}>
          Nếu bạn chưa có mật khẩu thì hãy{" "}
          <span onClick={onSwitchToSignup} style={{ color: c.blue, fontWeight: 600, cursor: "pointer" }}>
            đăng ký tại đây
          </span>
        </div>
      </div>

      {/* Footer chứa nút Hủy và nút Đăng nhập */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, padding: "16px 24px", borderTop: "1px solid #eceef5" }}>
        <button onClick={onClose} style={{
          background: "#fff", border: "1px solid #dde1ee", borderRadius: 10, padding: "10px 20px",
          fontSize: 13.5, fontWeight: 600, color: "#12172e", cursor: "pointer"
        }}>Hủy</button>
        <button onClick={handleLogin} style={{
          background: c.blue, border: "none", borderRadius: 10, padding: "10px 22px",
          fontSize: 13.5, fontWeight: 600, color: "#fff", cursor: "pointer"
        }}>Đăng nhập</button>
      </div>
    </div>
  );
}

/**
 * Component proxy dự phòng cho Form đăng ký thông tin.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm callback đóng modal
 */
export default function SignupFormModalProxy({ onClose }) {
  // Biến proxy để bọc ngoài nếu cần, nhưng ta xuất trực tiếp SignupForm
}

/**
 * Component SignupForm hiển thị form đăng ký tài khoản mới.
 *
 * @component
 * @param {object} props
 * @param {function} props.onClose - Hàm callback đóng popup modal
 * @param {function} props.onSwitchToLogin - Hàm callback chuyển đổi sang giao diện đăng nhập
 * @returns {React.ReactElement} Form đăng ký
 */
export function SignupForm({ onClose, onSwitchToLogin }) {
  // States quản lý dữ liệu đầu vào của các trường Đăng ký
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // State quản lý lỗi hiển thị phía người dùng
  const [error, setError] = useState("");

  /**
   * Xử lý đăng ký tài khoản mới.
   * Validate dữ liệu trùng khớp mật khẩu và gửi API auth.register.
   */
  const handleSignup = async () => {
    setError("");
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Vui lòng điền đầy đủ tất cả các trường.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }
    try {
      // Gửi đúng trường spelling của backend: comfirmPassword
      await userApi.auth.register(username.trim(), password, confirmPassword, email.trim());
      alert("Đăng ký thành công! Hãy đăng nhập bằng tài khoản mới.");
      onClose(); // Đóng modal sau khi đăng ký thành công
    } catch (e) {
      setError(e.message || "Đăng ký không thành công. Tên đăng nhập hoặc email có thể đã được sử dụng.");
    }
  };

  return (
    // Box modal bọc ngoài Form đăng ký
    <div onClick={(e) => e.stopPropagation()} style={{
      background: "#ffffff", borderRadius: 16, width: "100%", maxWidth: 460, margin: "auto",
      boxShadow: "0 20px 60px rgba(0,0,0,0.35)", overflow: "hidden"
    }}>
      {/* Header Modal */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #eceef5" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#12172e" }}>Đăng ký thông tin</div>
        <X size={20} color="#888ea8" style={{ cursor: "pointer" }} onClick={onClose} />
      </div>

      {/* Body Modal chứa Form */}
      <div style={{ padding: "22px 24px" }}>
        {error && (
          <div style={{ color: "#dc2626", background: "#fdeaea", padding: 10, borderRadius: 8, fontSize: 12.5, marginBottom: 14 }}>
            {error}
          </div>
        )}

        {/* Input Tên đăng nhập */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Tên đăng nhập (User)</div>
        <input 
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Nhập tên đăng nhập..." 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none", marginBottom: 18
          }} 
        />

        {/* Input Email */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Email</div>
        <input 
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="email@example.com" 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none", marginBottom: 18
          }} 
        />

        {/* Input Mật khẩu */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Mật khẩu</div>
        <input 
          type="password" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu" 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none", marginBottom: 18
          }} 
        />

        {/* Input Nhập lại mật khẩu */}
        <div style={{ fontSize: 13, fontWeight: 600, color: "#12172e", marginBottom: 8 }}>Nhập lại mật khẩu</div>
        <input 
          type="password" 
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          placeholder="Nhập lại mật khẩu để xác nhận" 
          style={{
            width: "100%", boxSizing: "border-box", background: "#fff", border: "1px solid #dde1ee", borderRadius: 10,
            padding: "11px 14px", fontSize: 13.5, color: "#12172e", outline: "none"
          }} 
          onKeyDown={e => e.key === 'Enter' && handleSignup()}
        />
      </div>

      {/* Footer Modal chứa nút điều hướng và nút Submit Đăng ký */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, padding: "16px 24px", borderTop: "1px solid #eceef5" }}>
        <button onClick={onClose} style={{
          background: "#fff", border: "1px solid #dde1ee", borderRadius: 10, padding: "10px 20px",
          fontSize: 13.5, fontWeight: 600, color: "#12172e", cursor: "pointer"
        }}>Hủy</button>
        <button onClick={handleSignup} style={{
          background: c.blue, border: "none", borderRadius: 10, padding: "10px 22px",
          fontSize: 13.5, fontWeight: 600, color: "#fff", cursor: "pointer"
        }}>Đăng ký thông tin</button>
      </div>
    </div>
  );
}