# Hướng dẫn Kiểm thử Chức năng Frontend Admin (Sau khi Tích hợp API)

Tài liệu này cung cấp hướng dẫn kiểm thử (test) chi tiết cho giao diện trang Admin sau khi đã kết nối thành công các chức năng với Spring Boot API.

---

## 📋 Mục lục
1. [Chuẩn bị Môi trường Kiểm thử](#1-chuẩn-bị-môi-trường-kiểm-thử)
2. [Các Kịch bản Kiểm thử chi tiết (Test Cases)](#2-các-kịch-bản-kiểm-thử-chi-tiết-test-cases)
   - [Kịch bản 1: Xác thực quyền đăng nhập Admin](#kịch-bản-1-xác-thực-quyền-đăng-nhập-admin)
   - [Kịch bản 2: Tải dữ liệu Dashboard (Thống kê)](#kịch-bản-2-tải-dữ-liệu-dashboard-thống-kê)
   - [Kịch bản 3: Kiểm thử Quản lý Người dùng (User CRUD)](#kịch-bản-3-kiểm-thử-quản-lý-người-dùng-user-crud)
   - [Kịch bản 4: Kiểm thử Quản lý Bài viết (Post CRUD)](#kịch-bản-4-kiểm-thử-quản-lý-bài-viết-post-crud)
   - [Kịch bản 5: Kiểm thử Quản lý Danh mục (Category CRUD)](#kịch-bản-5-kiểm-thử-quản-lý-danh-mục-category-crud)
   - [Kịch bản 6: Kiểm thử Quản lý Bình luận (Comments)](#kịch-bản-6-kiểm-thử-quản-lý-bình-luận-comments)
3. [Quy trình chẩn đoán lỗi nhanh (Troubleshooting)](#3-quy-trình-chẩn-đoán-lỗi-nhanh-troubleshooting)

---

## 1. Chuẩn bị Môi trường Kiểm thử

Đảm bảo các thành phần sau đang được chạy song song:
1. **MySQL Database**: Đang chạy tại cổng đã cấu hình (ví dụ: `localhost:3377`).
2. **Spring Boot Backend**: Đang chạy tại `http://localhost:8080`.
3. **React Frontend**: Mở terminal tại thư mục `Blog_frontend/Blog_frontend` và chạy lệnh sau để khởi động:
   ```bash
   npm run dev
   ```
   Ứng dụng React sẽ chạy tại địa chỉ mặc định `http://localhost:5173`.
4. Mở **Developer Tools** trên trình duyệt (phím `F12` hoặc chuột phải chọn *Inspect*) và chuyển sang tab **Console** và **Network** để dễ dàng theo dõi các request API.

---

## 2. Các Kịch bản Kiểm thử chi tiết (Test Cases)

### Kịch bản 1: Xác thực quyền đăng nhập Admin
* **Mục tiêu**: Đảm bảo chỉ những tài khoản có vai trò Admin mới có thể tải và xem dữ liệu trang Admin.
* **Các bước thực hiện**:
  1. Thực hiện đăng nhập trên giao diện client bằng tài khoản **Thường** (User).
  2. Truy cập vào trang quản trị `/admin` (hoặc render component Admin).
  3. **Kết quả mong đợi**:
     * Màn hình hiển thị thông báo lỗi: `Lỗi: Bạn không có quyền truy cập` (HTTP 403 Forbidden).
     * Kiểm tra tab *Network* thấy request `/api/admin/dashboard` trả về mã lỗi `403`.
  4. Quay lại đăng nhập bằng tài khoản **Admin** (ví dụ tài khoản đã set `admin = 1` trong DB).
  5. Truy cập lại trang quản trị `/admin`.
  6. **Kết quả mong đợi**: Giao diện trang Admin hiển thị đầy đủ thanh Menu bên trái và dữ liệu các trang không có lỗi.

---

### Kịch bản 2: Tải dữ liệu Dashboard (Thống kê)
* **Mục tiêu**: Đảm bảo các con số thống kê trên màn hình "Tổng quan" khớp hoàn toàn với dữ liệu thực tế từ database backend.
* **Các bước thực hiện**:
  1. Đăng nhập với quyền Admin và chọn menu **Tổng quan**.
  2. Quan sát các hộp chỉ số: *Người dùng*, *Bài viết*.
  3. **Kết quả mong đợi**:
     * Hiển thị đúng số lượng User và số lượng Post hiện tại trong cơ sở dữ liệu.
     * Bảng "Bài viết mới nhất" hiển thị danh sách các bài viết lấy từ API `/api/admin/posts` (sắp xếp mới nhất ở trên).
     * Kiểm tra tab *Network* của trình duyệt có request `GET /api/admin/dashboard` trả về mã trạng thái `200 OK`.

---

### Kịch bản 3: Kiểm thử Quản lý Người dùng (User CRUD)
* **Mục tiêu**: Kiểm tra các hành động Xem, Thêm, Sửa, Xóa tài khoản thành viên.
* **Các bước thực hiện**:
  1. Nhấp chọn menu **Quản lý người dùng** trên Sidebar.
  2. **Test Xem danh sách**: Đảm bảo danh sách người dùng hiển thị đầy đủ tên, email, vai trò (Admin/User).
  3. **Test Thêm mới**:
     * Nhấp chọn nút **+ Thêm người dùng**.
     * Nhập thông tin: Username (`test_crud`), Email (`test_crud@gmail.com`), Password (`123456`), chọn Vai trò (`User`).
     * Nhấn **Thêm**.
     * **Kết quả mong đợi**: Modal đóng, dòng chứa user `test_crud` xuất hiện ở đầu bảng. Kiểm tra DB thấy user mới đã được lưu.
  4. **Test Chỉnh sửa**:
     * Nhấp biểu tượng sửa (Edit) ở dòng user vừa tạo.
     * Thay đổi Email thành `test_crud_updated@gmail.com` và đổi vai trò thành `Admin`.
     * Nhấn **Lưu**.
     * **Kết quả mong đợi**: Thông tin trên bảng cập nhật ngay lập tức. Cột vai trò hiển thị badge `Admin`.
  5. **Test Xóa**:
     * Nhấp biểu tượng xóa (Delete) ở dòng user `test_crud`.
     * Xác nhận hộp thoại thông báo.
     * **Kết quả mong đợi**: Dòng user biến mất khỏi giao diện. Gửi lại request kiểm tra DB để xác định user đã bị xóa hoàn toàn khỏi DB.

---

### Kịch bản 4: Kiểm thử Quản lý Bài viết (Post CRUD)
* **Mục tiêu**: Kiểm tra các chức năng viết bài, xuất bản bài, sửa bài viết và xóa bài viết khỏi hệ thống.
* **Các bước thực hiện**:
  1. Chọn menu **Tổng quan** hoặc trang quản lý bài viết.
  2. **Test Thêm bài viết mới**:
     * Nhấn nút **+ Viết bài mới**.
     * Nhập các thông tin: Tiêu đề (`Bài viết kiểm thử API`), Chọn danh mục hiện có, Nhập Nội dung chi tiết.
     * Nhấn nút **Xuất bản** (lưu với trạng thái `Đã xuất bản` / `published = true`).
     * **Kết quả mong đợi**: Hệ thống chuyển hướng về trang Tổng quan. Bài viết mới xuất hiện trên bảng bài viết mới nhất.
  3. **Test Sửa bài viết**:
     * Chọn nút sửa (Edit) tại dòng bài viết vừa tạo.
     * Thay đổi Tiêu đề thành `Bài viết kiểm thử API (Đã cập nhật)` và sửa lại nội dung.
     * Nhấn **Xuất bản** hoặc lưu lại.
     * **Kết quả mong đợi**: Bài viết được cập nhật nội dung mới trên trang Admin.
  4. **Test Xóa bài viết**:
     * Nhấn nút xóa (Delete) của bài viết này.
     * Xác nhận thông báo xóa.
     * **Kết quả mong đợi**: Bài viết biến mất khỏi danh sách.

---

### Kịch bản 5: Kiểm thử Quản lý Danh mục (Category CRUD)
* **Mục tiêu**: Đảm bảo các danh mục bài viết có thể được quản lý tập trung và cập nhật chính xác sang dropdown trong form viết bài.
* **Các bước thực hiện**:
  1. Chọn menu **Quản lý danh mục**.
  2. **Test Thêm mới**: Thêm một danh mục mới có tên là `Mẹo Lập Trình` (slug: `meo-lap-trinh`). Nhấn lưu.
  3. **Kết quả mong đợi**: Danh mục xuất hiện trong bảng danh mục.
  4. Mở lại form **Viết bài mới** -> Kiểm tra dropdown chọn danh mục.
  5. **Kết quả mong đợi**: Dropdown cập nhật thêm tùy chọn `Mẹo Lập Trình`.

---

### Kịch bản 6: Kiểm thử Quản lý Bình luận (Comments)
* **Mục tiêu**: Đảm bảo danh sách bình luận của độc giả hiển thị đầy đủ và Admin có quyền xóa bỏ các bình luận vi phạm.
* **Các bước thực hiện**:
  1. Chọn menu **Quản lý bình luận**.
  2. **Kết quả mong đợi**: Tải thành công danh sách bình luận (Nội dung, Tên người bình luận, Bài viết gốc, Ngày viết) từ API `/api/admin/comments`.
  3. Chọn bình luận bất kỳ và nhấn **Xóa**.
  4. **Kết quả mong đợi**: Bình luận biến mất khỏi danh sách trang quản trị và không còn xuất hiện khi người đọc xem chi tiết bài viết đó bên ngoài trang chủ.

---

## 3. Quy trình chẩn đoán lỗi nhanh (Troubleshooting)

Nếu trong lúc test giao diện không tải được dữ liệu hoặc báo lỗi hệ thống, hãy thực hiện kiểm tra theo trình tự sau:

| Hiện tượng | Nguyên nhân phổ biến | Cách khắc phục |
| :--- | :--- | :--- |
| Màn hình trắng hoặc báo lỗi đỏ | Backend Spring Boot chưa chạy hoặc sai cổng kết nối. | Mở terminal backend chạy lệnh `./gradlew bootRun` và kiểm tra cổng truy cập (mặc định: `http://localhost:8080`). |
| Lỗi Console: `CORS policy... blocked` | Backend chưa cho phép cổng `http://localhost:5173` gọi API. | Kiểm tra lớp `SecurityConfig.java` ở backend. Đảm bảo phần `setAllowedOrigins` có chứa địa chỉ chính xác của React Frontend. |
| Mọi trang Admin đều báo lỗi `401 Unauthorized` | Bạn chưa thực hiện đăng nhập hoặc Cookie xác thực chưa được gửi đi kèm. | 1. Mở API Đăng nhập trên Postman (hoặc form đăng nhập frontend) để lấy Session.<br>2. Đảm bảo trong hàm `fetch` có thuộc tính `credentials: "include"`. |
| Nhận lỗi `403 Forbidden` sau khi đăng nhập | Tài khoản của bạn là tài khoản thường, chưa có quyền Admin. | Mở cơ sở dữ liệu MySQL chạy truy vấn: `UPDATE users SET admin = 1 WHERE username = 'tên_của_bạn';` sau đó **đăng nhập lại** trên giao diện để áp dụng quyền mới. |
| Lỗi `400 Bad Request` khi thêm/sửa dữ liệu | Dữ liệu gửi lên API bị thiếu trường bắt buộc (ví dụ: Thiếu `password` khi tạo user, hoặc truyền chuỗi danh mục thay vì ID danh mục). | Nhấn F12, mở tab **Network**, xem chi tiết request gửi đi ở phần **Payload** (Body) xem định dạng gửi lên có khớp hoàn toàn với mô tả của tài liệu API hay chưa. |
