import { useState, useEffect } from 'react';
import Admin from './component/Admin/Admin';
import UserApp from './component/User/User';

/**
 * Hàm phân tích URL hash hiện tại để xác định router.
 * Ví dụ:
 *   - Nếu URL là http://localhost:5173/#/admin -> trả về 'admin' (Trang Quản trị)
 *   - Mọi hash khác hoặc trống -> trả về 'user' (Trang Độc giả/Người dùng mặc định)
 * 
 * @returns {string} Tên router ('admin' hoặc 'user')
 */
function getRoute() {
  const hash = window.location.hash.replace('#', '');
  if (hash === '/admin') return 'admin';
  return 'user';
}

/**
 * Component App - Component gốc của ứng dụng React.
 * Quản lý định tuyến cấp cao nhất bằng cách lắng nghe sự kiện thay đổi hash của trình duyệt (hashchange).
 */
function App() {
  // State lưu trữ trang hiện tại cần hiển thị (khởi tạo dựa trên hash hiện tại của trình duyệt)
  const [route, setRoute] = useState(getRoute);

  // Hook lắng nghe sự thay đổi URL Hash để cập nhật lại state route tương ứng
  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHashChange);
    // Cleanup event listener khi component bị unmount
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div>
      {/* Nút chuyển đổi nhanh vai trò hệ thống — cố định ở góc dưới bên phải màn hình */}
      <button
        onClick={() => {
          // Thay đổi hash trên thanh địa chỉ để kích hoạt router tương ứng
          const next = route === 'admin' ? '#/user' : '#/admin';
          window.location.hash = next;
        }}
        style={{
          position: 'fixed', bottom: 20, right: 20, zIndex: 9999,
          padding: '10px 18px', borderRadius: 10,
          background: route === 'admin' ? '#2563eb' : '#0b1437',
          color: '#fff', border: 'none', cursor: 'pointer',
          fontWeight: 700, fontSize: 13,
          boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
          display: 'flex', alignItems: 'center', gap: 8,
        }}
      >
        {route === 'admin' ? '🌐 Xem Trang User' : '🔧 Xem Trang Admin'}
      </button>

      {/* Hiển thị Component giao diện quản trị Admin hoặc giao diện người dùng User tương ứng */}
      {route === 'admin' ? <Admin /> : <UserApp />}
    </div>
  );
}

export default App;
