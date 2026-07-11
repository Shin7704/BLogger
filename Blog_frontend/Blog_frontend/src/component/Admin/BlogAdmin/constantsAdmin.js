/**
 * Bảng màu sắc chủ đạo của giao diện Quản trị viên (Admin).
 * Thường sử dụng tông màu tối (navy/ink) kết hợp với màu xanh dương và các màu trạng thái (xanh lá, vàng, đỏ).
 */
export const COLORS = {
    navy: "#0b1437",         // Màu nền Sidebar và Header chính
    navyHover: "#1b254f",    // Màu khi di chuột vào phần tử Sidebar
    blue: "#2563eb",         // Màu xanh thương hiệu nổi bật (Primary)
    blueLight: "#e8efff",    // Màu xanh nhạt cho tag/badge
    green: "#16a34a",        // Trạng thái thành công, Đã xuất bản, Hoạt động
    greenLight: "#e7f8ee",   // Nền tag xanh lá nhạt
    amber: "#d97706",        // Trạng thái chờ, Bản nháp
    amberLight: "#fef3e2",   // Nền tag vàng nhạt
    red: "#dc2626",          // Trạng thái hủy, Xóa, Bị khóa
    redLight: "#fdeaea",     // Nền tag đỏ nhạt
    purple: "#7c3aed",       // Màu phụ nổi bật
    purpleLight: "#f1e9fe",  // Nền tag tím nhạt
    ink: "#111827",          // Màu chữ tối chính
    muted: "#6b7280",        // Màu chữ phụ/mờ
    line: "#e5e7eb",         // Màu đường kẻ viền/phân chia
    bg: "#f4f6fb",           // Màu nền trang chính (content area)
};

/**
 * Danh sách các mục điều hướng trên Sidebar của Admin.
 * Mỗi mục bao gồm khóa định danh (key), nhãn hiển thị (label) và biểu tượng cảm xúc (emoji).
 */
export const NAV_ITEMS = [
    { key: "tong-quan", label: "Tổng quan", icon: "📊" },
    { key: "nguoi-dung", label: "Quản lý người dùng", icon: "👥" },
    { key: "bai-viet", label: "Quản lý bài viết", icon: "📄" },
    { key: "binh-luan", label: "Quản lý bình luận", icon: "💬" },
    { key: "danh-muc", label: "Quản lý danh mục", icon: "🗂️" },
    { key: "dong-gop", label: "Quản lý đóng góp ý kiến", icon: "✉️" },
];

/**
 * Dữ liệu giả định (Mock Data) của Người dùng để hiển thị trong trường hợp API lỗi hoặc khi thiết kế giao diện.
 */
export const INITIAL_USERS = [
    { id: 1, name: "Nguyễn Văn A", email: "nguyenvana@example.com", role: "Admin", status: "Hoạt động", date: "28/05/2025" },
    { id: 2, name: "Trần Thị B", email: "tranthib@example.com", role: "User", status: "Hoạt động", date: "27/05/2025" },
    { id: 3, name: "Lê Văn C", email: "levanc@example.com", role: "User", status: "Hoạt động", date: "25/05/2025" },
    { id: 4, name: "Phạm Thị D", email: "phamthid@example.com", role: "User", status: "Bị khóa", date: "24/05/2025" },
    { id: 5, name: "Hoàng Văn E", email: "hoangvane@example.com", role: "User", status: "Hoạt động", date: "21/05/2025" },
    { id: 6, name: "Đỗ Thị F", email: "dothif@example.com", role: "User", status: "Hoạt động", date: "20/05/2025" },
    { id: 7, name: "Bùi Văn G", email: "buivang@example.com", role: "User", status: "Bị khóa", date: "19/05/2025" },
];

/**
 * Dữ liệu giả định (Mock Data) của Bài viết.
 */
export const INITIAL_POSTS = [
    { id: 1, title: "Hướng dẫn xây dựng REST API với Spring Boot", category: "Lập trình", author: "Admin", status: "Đã xuất bản", date: "28/05/2025", content: "Spring Boot là một framework mạnh mẽ giúp xây dựng các ứng dụng Java nhanh chóng và dễ dàng. Trong bài viết này, chúng ta sẽ tìm hiểu cách xây dựng một REST API đơn giản với Spring Boot.", allowComments: true, showHome: true },
    { id: 2, title: "ReactJS cho người mới bắt đầu", category: "Công nghệ", author: "Admin", status: "Bản nháp", date: "27/05/2025", content: "ReactJS là thư viện JavaScript phổ biến để xây dựng giao diện người dùng.", allowComments: true, showHome: false },
    { id: 3, title: "Cơ sở dữ liệu MySQL cơ bản", category: "Lập trình", author: "Admin", status: "Đã xuất bản", date: "25/05/2025", content: "MySQL là hệ quản trị cơ sở dữ liệu quan hệ phổ biến nhất hiện nay.", allowComments: true, showHome: true },
    { id: 4, title: "Cuộc sống lập trình viên", category: "Cuộc sống", author: "Admin", status: "Đã xuất bản", date: "24/05/2025", content: "Những câu chuyện thú vị về nghề lập trình viên.", allowComments: true, showHome: true },
    { id: 5, title: "Docker là gì? Hướng dẫn cơ bản", category: "Công nghệ", author: "Admin", status: "Bản nháp", date: "21/05/2025", content: "Docker là nền tảng container hóa ứng dụng phổ biến.", allowComments: false, showHome: false },
];

/**
 * Dữ liệu giả định (Mock Data) của Bình luận.
 */
export const COMMENTS = [
    { id: 1, content: "Bài viết rất hữu ích, cảm ơn tác giả!", post: "Hướng dẫn xây dựng REST API với Spring Boot", author: "Nguyễn Văn B", status: "Đã duyệt", date: "28/05/2025" },
    { id: 2, content: "Có thể hướng dẫn thêm về security được không?", post: "Hướng dẫn xây dựng REST API với Spring Boot", author: "Trần Thị C", status: "Đã duyệt", date: "28/05/2025" },
    { id: 3, content: "Khi nào deploy lên server cần lưu ý gì không?", post: "Hướng dẫn xây dựng REST API với Spring Boot", author: "Lê Văn D", status: "Chờ duyệt", date: "28/05/2025" },
    { id: 4, content: "Great bài viết!", post: "ReactJS cho người mới bắt đầu", author: "Phạm Thị E", status: "Đã duyệt", date: "27/05/2025" },
    { id: 5, content: "Rất chi tiết và dễ hiểu", post: "Cơ sở dữ liệu MySQL cơ bản", author: "Hoàng Văn F", status: "Đã duyệt", date: "25/05/2025" },
];

/**
 * Dữ liệu giả định (Mock Data) cho Danh mục và số lượng bài viết tương ứng.
 */
export const CATEGORIES = [
    { id: 1, name: "Công nghệ", count: 45 },
    { id: 2, name: "Lập trình", count: 78 },
    { id: 3, name: "Cuộc sống", count: 23 },
    { id: 4, name: "Kiến thức", count: 34 },
    { id: 5, name: "Thủ thuật", count: 12 },
    { id: 6, name: "Khác", count: 8 },
];

/**
 * Danh sách các tùy chọn danh mục dùng để tạo mới/chỉnh sửa bài viết.
 */
export const CATEGORY_OPTIONS = ["Công nghệ", "Lập trình", "Cuộc sống", "Kiến thức", "Thủ thuật", "Khác"];