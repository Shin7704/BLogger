import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Edit3, Save, X, Shield, Calendar, ChevronRight, LogOut } from "lucide-react";
import { c } from "./constantsUser";
import { userApi } from "./apiUser";

/* ==========================================================================
   COMPONENT: ProfilePage — Trang thông tin cá nhân người dùng
   ========================================================================== */

/**
 * Component ProfilePage hiển thị thông tin cá nhân của người dùng hiện tại,
 * hỗ trợ chỉnh sửa thông tin (Tên hiển thị, Email, Mật khẩu mới) và thực hiện Đăng xuất.
 *
 * @component
 * @param {object} props
 * @param {function} props.go - Hàm điều hướng chuyển trang
 * @param {object} props.currentUser - Dữ liệu tài khoản người dùng đang đăng nhập truyền từ App cha
 * @param {function} props.onLogout - Hàm callback xử lý đăng xuất tài khoản
 * @returns {React.ReactElement} Giao diện trang cá nhân hoặc giao diện thông báo chưa đăng nhập
 */
export default function ProfilePage({ go, currentUser, onLogout }) {
  // State chứa thông tin cá nhân chi tiết lấy từ API
  const [profile, setProfile] = useState(null);
  // State quản lý trạng thái đang tải dữ liệu (spinner)
  const [loading, setLoading] = useState(true);
  // State xác định xem có đang ở chế độ chỉnh sửa thông tin (edit mode) hay không
  const [editing, setEditing] = useState(false);
  // State xác định xem có đang gửi yêu cầu lưu thông tin lên API hay không
  const [saving, setSaving] = useState(false);
  // State chứa thông báo phản hồi (thành công/lỗi) để hiển thị lên giao diện
  const [message, setMessage] = useState(null);

  // Các State quản lý dữ liệu nhập liệu của các trường trong Form
  const [formUsername, setFormUsername] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");

  // Các State quản lý hiệu ứng hover chuột lên các nút bấm (thay thế cho CSS :hover)
  const [hoverEdit, setHoverEdit] = useState(false);
  const [hoverSave, setHoverSave] = useState(false);
  const [hoverCancel, setHoverCancel] = useState(false);
  const [hoverLogout, setHoverLogout] = useState(false);

  // useEffect tự động gọi API lấy thông tin hồ sơ mới nhất khi currentUser thay đổi
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await userApi.profile.get();
        setProfile(data);
        setFormUsername(data.username || "");
        setFormEmail(data.email || "");
      } catch (err) {
        console.error("Lỗi khi tải thông tin cá nhân:", err);
        // Nếu API lỗi, fallback sử dụng dữ liệu truyền từ component cha
        if (currentUser) {
          setProfile(currentUser);
          setFormUsername(currentUser.username || "");
          setFormEmail(currentUser.email || "");
        }
      } finally {
        setLoading(false); // Hoàn thành tải dữ liệu
      }
    };
    fetchProfile();
  }, [currentUser]);

  /**
   * Xử lý lưu thông tin chỉnh sửa lên server.
   * Gửi API cập nhật thông tin và cập nhật lại state cục bộ nếu thành công.
   */
  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      // Gọi API cập nhật thông tin cá nhân
      await userApi.profile.update(
        formUsername || undefined,
        formEmail || undefined,
        formPassword || undefined
      );
      // Cập nhật lại state profile cục bộ
      setProfile(prev => ({
        ...prev,
        username: formUsername || prev.username,
        email: formEmail || prev.email,
      }));
      setFormPassword(""); // Reset trường mật khẩu mới về rỗng
      setEditing(false); // Thoát chế độ chỉnh sửa
      setMessage({ type: "success", text: "Cập nhật thông tin thành công!" });
      // Tự động ẩn thông báo kết quả sau 4 giây
      setTimeout(() => setMessage(null), 4000);
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Lỗi khi cập nhật thông tin." });
    } finally {
      setSaving(false);
    }
  };

  /**
   * Hủy bỏ chế độ chỉnh sửa, khôi phục lại các giá trị ban đầu trong input form.
   */
  const handleCancel = () => {
    setEditing(false);
    setFormUsername(profile?.username || "");
    setFormEmail(profile?.email || "");
    setFormPassword("");
    setMessage(null);
  };

  // Trường hợp chưa đăng nhập, hiển thị thông báo yêu cầu đăng nhập kèm nút về trang chủ
  if (!currentUser) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
        <div style={{
          background: c.card, border: `1px solid ${c.border}`, borderRadius: 20,
          padding: "48px 32px",
        }}>
          {/* Biểu tượng ổ khóa khóa */}
          <div style={{
            width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
            background: `linear-gradient(135deg, ${c.blue}18, ${c.purple}18)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Lock size={28} color={c.textFaint} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: c.text, marginBottom: 8 }}>
            Bạn chưa đăng nhập
          </div>
          <p style={{ color: c.textFaint, fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
            Vui lòng đăng nhập để xem và chỉnh sửa thông tin cá nhân.
          </p>
          {/* Nút quay về trang chủ */}
          <button
            onClick={() => go("home")}
            style={{
              background: `linear-gradient(135deg, ${c.blue}, #7c3aed)`,
              color: "#fff", border: "none", borderRadius: 12,
              padding: "12px 32px", fontSize: 14, fontWeight: 600, cursor: "pointer",
              boxShadow: `0 4px 16px ${c.blueGlow}`,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            Quay về trang chủ
          </button>
        </div>
      </div>
    );
  }

  // Giao diện Spinner loading khi đang tải dữ liệu từ API
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          border: `3px solid ${c.border}`, borderTopColor: c.blue,
          animation: "profileSpin 0.8s linear infinite",
        }} />
        <style>{`@keyframes profileSpin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // Khai báo các biến hiển thị thông tin tiện ích
  const displayName = profile?.username || currentUser?.username || "User";
  const displayEmail = profile?.email || currentUser?.email || "";
  const avatarInitial = displayName.charAt(0).toUpperCase();
  const joinDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("vi-VN", { year: "numeric", month: "long", day: "numeric" })
    : "Không rõ";
  const role = profile?.role || currentUser?.role || "USER";

  return (
    // Layout chính trang cá nhân với max width 720px
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "36px 20px 60px" }}>
      
      {/* Thanh Breadcrumb hướng dẫn vị trí */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 28 }}>
        <span
          onClick={() => go("home")}
          style={{ fontSize: 13, color: c.textFaint, cursor: "pointer", transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = c.blue}
          onMouseLeave={e => e.target.style.color = c.textFaint}
        >
          Trang chủ
        </span>
        <ChevronRight size={14} color={c.textFaint} />
        <span style={{ fontSize: 13, color: c.blue, fontWeight: 600 }}>Thông tin cá nhân</span>
      </div>

      {/* HEADER CARD: Hiển thị Banner trang trí, Avatar và Thông tin cơ bản */}
      <div style={{
        background: c.card, border: `1px solid ${c.border}`, borderRadius: 20,
        overflow: "hidden", marginBottom: 24,
      }}>
        {/* Banner trang trí với màu gradient và hiệu ứng vòng tròn chìm */}
        <div style={{
          height: 120,
          background: "linear-gradient(135deg, #3b6bff, #7c3aed, #ec4899)",
          position: "relative",
        }}>
          <div style={{
            position: "absolute", top: -20, right: -20,
            width: 100, height: 100, borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }} />
          <div style={{
            position: "absolute", bottom: -15, left: 40,
            width: 60, height: 60, borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }} />
        </div>

        {/* Khu vực Avatar và các Badge vai trò, ngày tham gia */}
        <div style={{ padding: "0 32px 28px", marginTop: -44 }}>
          {/* Avatar dạng khối tròn hiển thị chữ cái đầu tiên của Username */}
          <div style={{
            width: 88, height: 88, borderRadius: "50%",
            background: "linear-gradient(135deg, #3b6bff, #7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: `4px solid ${c.card}`,
            boxShadow: "0 4px 20px rgba(59,107,255,0.25)",
            fontSize: 32, fontWeight: 800, color: "#fff",
            fontFamily: "'Inter', sans-serif",
          }}>
            {avatarInitial}
          </div>

          <div style={{ marginTop: 16, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: c.text }}>{displayName}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                <Mail size={14} color={c.textFaint} />
                <span style={{ fontSize: 13.5, color: c.textFaint }}>{displayEmail || "Chưa cập nhật email"}</span>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 10, flexWrap: "wrap" }}>
                {/* Badge vai trò: Quản trị viên (ADMIN) hoặc Người dùng (USER) */}
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "4px 12px", borderRadius: 20,
                  fontSize: 11, fontWeight: 600,
                  background: role === "ADMIN" ? `${c.purple}18` : `${c.blue}18`,
                  color: role === "ADMIN" ? c.purple : c.blue,
                }}>
                  <Shield size={12} />
                  {role === "ADMIN" ? "Quản trị viên" : "Người dùng"}
                </span>
                {/* Badge ngày tạo tài khoản */}
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "4px 12px", borderRadius: 20,
                  fontSize: 11, fontWeight: 600,
                  background: `${c.green}18`, color: c.green,
                }}>
                  <Calendar size={12} />
                  Tham gia: {joinDate}
                </span>
              </div>
            </div>

            {/* Nút bật chế độ chỉnh sửa thông tin (chỉ xuất hiện khi không ở chế độ edit) */}
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                onMouseEnter={() => setHoverEdit(true)}
                onMouseLeave={() => setHoverEdit(false)}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  background: hoverEdit ? c.blue : "transparent",
                  color: hoverEdit ? "#fff" : c.blue,
                  border: `1.5px solid ${c.blue}`,
                  borderRadius: 10, padding: "8px 18px",
                  fontSize: 13, fontWeight: 600, cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              >
                <Edit3 size={14} />
                Chỉnh sửa
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hiển thị thông báo phản hồi (Message success/error) */}
      {message && (
        <div style={{
          padding: "12px 18px", borderRadius: 12, marginBottom: 20,
          fontSize: 13.5, fontWeight: 600,
          background: message.type === "success" ? `${c.green}12` : "#fee2e2",
          color: message.type === "success" ? c.green : "#dc2626",
          border: `1px solid ${message.type === "success" ? `${c.green}30` : "#fecaca"}`,
          display: "flex", alignItems: "center", gap: 8,
          animation: "profileFadeIn 0.3s ease",
        }}>
          {message.type === "success" ? "✓" : "✕"} {message.text}
        </div>
      )}

      {/* BODY CARD: Khung điền thông tin tài khoản / form chỉnh sửa */}
      <div style={{
        background: c.card, border: `1px solid ${c.border}`, borderRadius: 20,
        padding: "28px 32px",
      }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: c.text, marginBottom: 24 }}>
          {editing ? "Chỉnh sửa thông tin" : "Thông tin tài khoản"}
        </div>

        {/* Trường thông tin: Tên người dùng */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: c.textDim, marginBottom: 8 }}>
            <User size={14} color={c.textFaint} />
            Tên người dùng
          </label>
          {editing ? (
            <input
              type="text"
              value={formUsername}
              onChange={e => setFormUsername(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px", borderRadius: 12,
                border: `1.5px solid ${c.border}`, background: c.bgAlt,
                fontSize: 14, color: c.text, outline: "none",
                fontFamily: "'Inter', sans-serif",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = c.blue}
              onBlur={e => e.target.style.borderColor = c.border}
            />
          ) : (
            <div style={{
              padding: "12px 16px", borderRadius: 12,
              background: c.bgAlt, border: `1px solid ${c.border}`,
              fontSize: 14, color: c.text,
            }}>
              {displayName}
            </div>
          )}
        </div>

        {/* Trường thông tin: Email */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: c.textDim, marginBottom: 8 }}>
            <Mail size={14} color={c.textFaint} />
            Email
          </label>
          {editing ? (
            <input
              type="email"
              value={formEmail}
              onChange={e => setFormEmail(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px", borderRadius: 12,
                border: `1.5px solid ${c.border}`, background: c.bgAlt,
                fontSize: 14, color: c.text, outline: "none",
                fontFamily: "'Inter', sans-serif",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = c.blue}
              onBlur={e => e.target.style.borderColor = c.border}
            />
          ) : (
            <div style={{
              padding: "12px 16px", borderRadius: 12,
              background: c.bgAlt, border: `1px solid ${c.border}`,
              fontSize: 14, color: c.text,
            }}>
              {displayEmail || "Chưa cập nhật"}
            </div>
          )}
        </div>

        {/* Trường thông tin: Mật khẩu mới (Chỉ hiển thị khi đang ở chế độ chỉnh sửa) */}
        {editing && (
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: c.textDim, marginBottom: 8 }}>
              <Lock size={14} color={c.textFaint} />
              Mật khẩu mới <span style={{ fontWeight: 400, color: c.textFaint }}>(bỏ trống nếu không đổi)</span>
            </label>
            <input
              type="password"
              value={formPassword}
              onChange={e => setFormPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: "100%", padding: "12px 16px", borderRadius: 12,
                border: `1.5px solid ${c.border}`, background: c.bgAlt,
                fontSize: 14, color: c.text, outline: "none",
                fontFamily: "'Inter', sans-serif",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = c.blue}
              onBlur={e => e.target.style.borderColor = c.border}
            />
          </div>
        )}

        {/* Thanh nút hành động khi ở chế độ chỉnh sửa (Lưu, Hủy) */}
        {editing && (
          <div style={{ display: "flex", gap: 12 }}>
            {/* Nút lưu thay đổi */}
            <button
              onClick={handleSave}
              disabled={saving}
              onMouseEnter={() => setHoverSave(true)}
              onMouseLeave={() => setHoverSave(false)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                background: hoverSave
                  ? "linear-gradient(135deg, #2d5be0, #6a2ed0)"
                  : "linear-gradient(135deg, #3b6bff, #7c3aed)",
                color: "#fff", border: "none", borderRadius: 12,
                padding: "11px 24px", fontSize: 14, fontWeight: 600,
                cursor: saving ? "not-allowed" : "pointer",
                opacity: saving ? 0.7 : 1,
                boxShadow: `0 4px 16px ${c.blueGlow}`,
                transition: "all 0.25s ease",
              }}
            >
              <Save size={15} />
              {saving ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
            {/* Nút hủy bỏ chỉnh sửa */}
            <button
              onClick={handleCancel}
              onMouseEnter={() => setHoverCancel(true)}
              onMouseLeave={() => setHoverCancel(false)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                background: hoverCancel ? `${c.border}` : "transparent",
                color: c.textDim, border: `1.5px solid ${c.border}`,
                borderRadius: 12, padding: "11px 24px",
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              <X size={15} />
              Hủy
            </button>
          </div>
        )}
      </div>

      {/* FOOTER CARD: Phần đăng xuất khỏi ứng dụng */}
      <div style={{
        background: c.card, border: `1px solid ${c.border}`, borderRadius: 20,
        padding: "24px 32px", marginTop: 24,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: c.text, marginBottom: 4 }}>Đăng xuất</div>
          <div style={{ fontSize: 13, color: c.textFaint }}>Thoát khỏi tài khoản trên trình duyệt này.</div>
        </div>
        {/* Nút đăng xuất tài khoản */}
        <button
          onClick={onLogout}
          onMouseEnter={() => setHoverLogout(true)}
          onMouseLeave={() => setHoverLogout(false)}
          style={{
            display: "flex", alignItems: "center", gap: 7,
            background: hoverLogout ? "#dc2626" : "transparent",
            color: hoverLogout ? "#fff" : "#dc2626",
            border: "1.5px solid #dc2626", borderRadius: 12,
            padding: "10px 22px", fontSize: 14, fontWeight: 600,
            cursor: "pointer", transition: "all 0.25s ease",
            flexShrink: 0,
          }}
        >
          <LogOut size={15} />
          Đăng xuất
        </button>
      </div>

      {/* Inline styles khai báo animation fade-in của thông báo phản hồi */}
      <style>{`
        @keyframes profileFadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
