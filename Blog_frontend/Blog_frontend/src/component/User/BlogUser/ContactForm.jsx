import React, { useState } from "react";
import { Send } from "lucide-react";
import { c } from "./constantsUser";
import { userApi } from "./apiUser";

/**
 * Component ContactForm là form dùng để thu thập thông tin phản hồi, liên hệ hoặc ý kiến đóng góp từ người dùng.
 * Hỗ trợ hiển thị dạng mini (ẩn border/background) hoặc dạng đầy đủ,
 * và tự động nhận diện thông tin email/username nếu người dùng đã đăng nhập.
 * 
 * @component
 * @param {object} props
 * @param {boolean} props.isMini - Nếu true, ẩn viền và nền của form (dùng lồng trong các component khác như HomePage)
 * @param {object} props.currentUser - Thông tin người dùng hiện tại đang đăng nhập (nếu có)
 * @returns {React.ReactElement} Form liên hệ
 */
export default function ContactForm({ isMini = false, currentUser }) {
  // State lưu trữ họ và tên người gửi (chỉ dùng khi chưa đăng nhập)
  const [name, setName] = useState("");
  // State lưu trữ email người gửi (chỉ dùng khi chưa đăng nhập)
  const [email, setEmail] = useState("");
  // State lưu trữ chủ đề phản hồi
  const [subject, setSubject] = useState("");
  // State lưu trữ nội dung chi tiết phản hồi
  const [content, setContent] = useState("");
  // State lưu trữ thông điệp lỗi khi validate hoặc gửi API thất bại
  const [error, setError] = useState("");
  // State lưu trữ thông điệp thành công khi gửi phản hồi thành công
  const [success, setSuccess] = useState("");
  // State quản lý trạng thái tải (loading) trong lúc chờ API phản hồi
  const [loading, setLoading] = useState(false);

  /**
   * Xử lý sự kiện submit Form.
   * Thực hiện validate dữ liệu nhập vào và gửi API.
   *
   * @param {React.FormEvent} e - Đối tượng sự kiện Form
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Ngăn hành vi reload trang mặc định của Form
    setError(""); // Reset thông điệp lỗi trước đó
    setSuccess(""); // Reset thông điệp thành công trước đó

    // Sử dụng thông tin của currentUser nếu đã đăng nhập, ngược lại lấy từ form nhập liệu
    const finalName = currentUser ? currentUser.username : name.trim();
    const finalEmail = currentUser ? currentUser.email : email.trim();
    const finalSubject = subject.trim();
    const finalContent = content.trim();

    // Kiểm tra tính hợp lệ của dữ liệu đầu vào
    if (!finalName || !finalEmail || !finalSubject || !finalContent) {
      setError(currentUser 
        ? "Vui lòng nhập đầy đủ chủ đề và nội dung chia sẻ." 
        : "Vui lòng nhập đầy đủ họ tên, email, chủ đề và nội dung."
      );
      return;
    }

    setLoading(true); // Bắt đầu trạng thái gửi dữ liệu
    try {
      // Gọi API gửi phản hồi (feedbacks)
      await userApi.feedbacks.submit(
        finalName,
        finalEmail,
        finalSubject,
        finalContent
      );
      setSuccess("Gửi ý kiến đóng góp thành công!");
      // Reset toàn bộ input trong form
      setName("");
      setEmail("");
      setSubject("");
      setContent("");
      // Tự động ẩn thông báo thành công sau 4 giây
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      setError(err.message || "Gửi ý kiến thất bại. Vui lòng thử lại sau.");
    } finally {
      setLoading(false); // Kết thúc trạng thái gửi dữ liệu
    }
  };

  return (
    // Box bao bọc bên ngoài của Form, style được điều chỉnh động dựa trên prop `isMini`
    <div style={{
      background: isMini ? "transparent" : c.card,
      border: isMini ? "none" : `1px solid ${c.border}`,
      borderRadius: 16,
      padding: isMini ? 0 : 26,
    }}>
      {/* Hiển thị box thông báo lỗi nếu có */}
      {error && (
        <div style={{ color: "#dc2626", background: "#fdeaea", padding: 10, borderRadius: 8, fontSize: 12.5, marginBottom: 14 }}>
          {error}
        </div>
      )}
      
      {/* Hiển thị box thông báo thành công nếu có */}
      {success && (
        <div style={{ color: c.green, background: `${c.green}18`, padding: 10, borderRadius: 8, fontSize: 12.5, marginBottom: 14 }}>
          {success}
        </div>
      )}

      {/* Ẩn Họ tên và Email khi đã đăng nhập (vì đã lấy tự động từ currentUser) */}
      {!currentUser && (
        <>
          {/* Ô nhập Họ và tên */}
          <input 
            placeholder="Họ và tên" 
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              width: "100%", boxSizing: "border-box", background: "#fff", border: `1px solid ${c.borderLight}`, borderRadius: 10,
              padding: "13px 16px", fontSize: 13.5, color: c.text, outline: "none", marginBottom: 14
            }} 
          />
          {/* Ô nhập Email */}
          <input 
            placeholder="Email" 
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width: "100%", boxSizing: "border-box", background: "#fff", border: `1px solid ${c.borderLight}`, borderRadius: 10,
              padding: "13px 16px", fontSize: 13.5, color: c.text, outline: "none", marginBottom: 14
            }} 
          />
        </>
      )}

      {/* Ô nhập Chủ đề tin nhắn */}
      <input 
        placeholder="Chủ đề" 
        value={subject}
        onChange={e => setSubject(e.target.value)}
        style={{
          width: "100%", boxSizing: "border-box", background: "#fff", border: `1px solid ${c.borderLight}`, borderRadius: 10,
          padding: "13px 16px", fontSize: 13.5, color: c.text, outline: "none", marginBottom: 14
        }} 
      />
      
      {/* Ô nhập Nội dung tin nhắn dạng Textarea */}
      <textarea 
        placeholder="Bạn có muốn chia sẻ gì không?" 
        rows={isMini ? 4 : 5} 
        value={content}
        onChange={e => setContent(e.target.value)}
        style={{
          width: "100%", boxSizing: "border-box", background: "#fff", border: `1px solid ${c.borderLight}`, borderRadius: 10,
          padding: "13px 16px", fontSize: 13.5, color: c.text, outline: "none", resize: "none", fontFamily: "inherit", marginBottom: 16
        }} 
      />
      
      {/* Nút gửi tin nhắn (bị disabled khi đang gửi dữ liệu) */}
      <button 
        onClick={handleSubmit} 
        disabled={loading}
        style={{
          width: "100%", background: c.blue, color: "#fff", border: "none", borderRadius: 10, padding: "13px",
          fontSize: 14, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          opacity: loading ? 0.7 : 1
        }}
      >
        <Send size={15} /> {loading ? "Đang gửi..." : "Gửi tin nhắn"}
      </button>
    </div>
  );
}