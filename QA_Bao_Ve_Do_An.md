# 🎓 TÀI LIỆU CÂU HỎI & CÂU TRẢ LỜI PHẢN BIỆN BẢO VỆ ĐỒ ÁN
## Hệ thống: Blog System (Spring Boot + MySQL + React/Vite)

Tài liệu này được biên soạn nhằm chuẩn bị tốt nhất cho buổi bảo vệ đồ án của bạn. Các câu hỏi được thiết kế bám sát kiến trúc công nghệ thực tế của hệ thống, bao gồm cả các câu hỏi cơ bản về thiết kế và các câu hỏi nâng cao về bảo mật, tối ưu hóa hệ thống.

---

## 📋 MỤC LỤC
1. [Phần 1: Kiến Trúc Hệ Thống & Thiết Kế Cơ Sở Dữ Liệu (ERD)](#phần-1-kiến-trúc-hệ-thống--thiết-kế-cơ-sở-dữ-liệu-erd)
2. [Phần 2: Công Nghệ Backend & Database (Spring Boot, Hibernate, MySQL)](#phần-2-công-nghệ-backend--database-spring-boot-hibernate-mysql)
3. [Phần 3: Cơ Chế Bảo Mật & Xác Thực (Spring Security, Session, Cookie)](#phần-3-cơ-chế-bảo-mật--xác-thực-spring-security-session-cookie)
4. [Phần 4: Công Nghệ Frontend (React, Vite, Vanilla CSS)](#phần-4-công-nghệ-frontend-react-vite-vanilla-css)
5. [Phần 5: Các Câu Hỏi Tình Huống & Tối Ưu Hệ Thống (Nâng cao)](#phần-5-các-câu-hỏi-tình-huống--tối-ưu-hệ-thống-nâng-cao)

---

## 📂 PHẦN 1: KIẾN TRÚC HỆ THỐNG & THIẾT KẾ CƠ SỞ DỮ LIỆU (ERD)

### ❓ Câu 1: Tại sao em lại lựa chọn mô hình tách biệt Frontend (React) và Backend (Spring Boot) thay vì phát triển kiểu Monolith truyền thống (ví dụ: dùng Thymeleaf, JSP)?
> **💡 Trả lời:**
> Em lựa chọn mô hình tách biệt (Decoupled/Single Page Application Architecture) vì các lý do sau:
> 1. **Tối ưu hóa trải nghiệm người dùng (UX)**: React giúp tạo ra trang web Single Page Application (SPA), chuyển trang mượt mà không cần tải lại toàn bộ trang, mang lại cảm giác nhanh và mượt như ứng dụng desktop.
> 2. **Tách biệt vai trò (Separation of Concerns)**: Backend chỉ tập trung xử lý logic nghiệp vụ và cung cấp dữ liệu qua API dưới dạng JSON. Frontend chỉ tập trung hiển thị và tương tác người dùng. Điều này giúp dễ bảo trì, nâng cấp, và phát triển song song (hai nhóm có thể làm việc cùng lúc).
> 3. **Khả năng tái sử dụng API**: Trong tương lai, nếu hệ thống phát triển thêm ứng dụng di động (Mobile App trên iOS/Android), em chỉ cần viết thêm Frontend Mobile và tái sử dụng toàn bộ hệ thống API Backend hiện tại mà không cần viết lại mã nguồn Backend.

---

### ❓ Câu 2: Hãy giải thích các mối quan hệ (Relationships) giữa các bảng trong sơ đồ thực thể liên kết (ERD) của hệ thống.
> **💡 Trả lời:**
> Hệ thống có 5 bảng chính với các mối quan hệ sau:
> 1. **Bảng `users` và `posts` (Quan hệ 1 - Nhiều)**: Một người dùng (User) có thể viết nhiều bài viết (Post), nhưng mỗi bài viết chỉ thuộc về một tác giả duy nhất. Khóa ngoại `author_id` trong bảng `posts` tham chiếu tới khóa chính `id` của bảng `users`.
> 2. **Bảng `categories` và `posts` (Quan hệ 1 - Nhiều)**: Một danh mục (Category) có thể chứa nhiều bài viết, nhưng mỗi bài viết chỉ thuộc về một danh mục. Khóa ngoại `category_id` trong bảng `posts` tham chiếu tới khóa chính `id` của bảng `categories`.
> 3. **Bảng `posts` và `comments` (Quan hệ 1 - Nhiều)**: Một bài viết có thể có nhiều bình luận (Comment), mỗi bình luận chỉ thuộc về một bài viết. Khóa ngoại `post_id` trong bảng `comments` tham chiếu tới `id` của bảng `posts`.
> 4. **Bảng `users` và `comments` (Quan hệ 1 - Nhiều)**: Một người dùng có thể viết nhiều bình luận, mỗi bình luận thuộc về một người viết duy nhất. Khóa ngoại `user_id` trong bảng `comments` tham chiếu tới `id` của bảng `users`.
> 5. **Bảng `feedbacks`**: Là bảng độc lập lưu trữ các đóng góp ý kiến từ khách truy cập không đăng nhập, không có liên kết khóa ngoại với các bảng khác.

---

### ❓ Câu 3: Khi xóa một danh mục (Category) đang có sẵn bài viết, hệ thống của em sẽ xử lý như thế nào? Tại sao lại chọn phương án đó?
> **💡 Trả lời:**
> Khi thiết kế cơ sở dữ liệu và mã nguồn, chúng ta có 3 phương án để xử lý:
> - *Phương án 1 (Cascade Delete)*: Xóa danh mục $\rightarrow$ Xóa toàn bộ bài viết thuộc danh mục đó. (Rất nguy hiểm vì mất dữ liệu ngoài ý muốn).
> - *Phương án 2 (Set Null / Set Default)*: Xóa danh mục $\rightarrow$ Cập nhật cột `category_id` của các bài viết liên quan thành `NULL` hoặc chuyển sang một danh mục mặc định (ví dụ: "Chưa phân loại").
> - *Phương án 3 (Restrict)*: Không cho phép xóa danh mục nếu danh mục đó vẫn còn chứa bài viết.
> 
> **Trong hệ thống của em:** Em chọn **Phương án 3** (hoặc kiểm tra nghiệp vụ trước khi xóa). Ở tầng Service, khi nhận yêu cầu xóa Category, hệ thống sẽ kiểm tra trong bảng `posts` xem có bài viết nào đang liên kết với `category_id` này không thông qua `postRepo.existsByCategoryId()`.
> - Nếu còn bài viết, hệ thống sẽ ném ra ngoại lệ và chặn không cho xóa, yêu cầu Admin phải chuyển các bài viết đó sang danh mục khác hoặc xóa bài viết trước. Điều này đảm bảo an toàn toàn vẹn dữ liệu (Data Integrity).

---

## 💻 PHẦN 2: CÔNG NGHỆ BACKEND & DATABASE (SPRING BOOT, HIBERNATE, MYSQL)

### ❓ Câu 4: Đối tượng DTO (Data Transfer Object) là gì? Tại sao em lại sử dụng DTO (`PostRequest`, `PostResponse`,...) mà không dùng trực tiếp các Entity (`Post`, `User`) để nhận và trả dữ liệu qua API?
> **💡 Trả lời:**
> Việc sử dụng DTO đem lại các lợi ích quan trọng về bảo mật, hiệu suất và kiến trúc hệ thống:
> 1. **Bảo mật thông tin**: Nếu trả trực tiếp Entity `User` về client, toàn bộ các trường bao gồm cả mật khẩu đã băm (`password`) sẽ bị gửi xuống Frontend, tạo lỗ hổng bảo mật. Sử dụng `UserResponse` giúp ta chỉ trả các trường cần thiết như `id`, `username`, `email`, `admin`.
> 2. **Tách biệt cấu trúc Database và Giao diện**: Entity ánh xạ chính xác cấu trúc bảng trong MySQL. Nhưng giao diện (Frontend) thường cần dữ liệu ở dạng phẳng (flat) hoặc bổ sung. Ví dụ: `PostResponse` cần hiển thị thêm tên tác giả `authorName` và tên danh mục `categoryName`, thay vị trả về cả một object Entity `User` hay `Category` cồng kềnh.
> 3. **Tránh lỗi vòng lặp tuần tự hóa (Circular Reference)**: Do quan hệ 2 chiều giữa các Entity (ví dụ: `User` chứa danh sách `Post`, `Post` lại chứa `User`), thư viện Jackson khi chuyển Entity sang JSON sẽ bị lặp vô hạn. DTO giải quyết triệt để lỗi này.

---

### ❓ Câu 5: Sự khác biệt giữa Lazy Loading (Tải lười) và Eager Loading (Tải háo hức) trong Hibernate/JPA? Em áp dụng chúng thế nào trong dự án của mình?
> **💡 Trả lời:**
> - **Eager Loading**: Khi ta truy vấn thực thể cha, Hibernate sẽ lập tức tạo lệnh `JOIN` để lấy toàn bộ các thực thể con liên quan lên bộ nhớ.
> - **Lazy Loading**: Khi ta truy vấn thực thể cha, Hibernate chỉ lấy dữ liệu của cha. Thực thể con sẽ không được tải cho đến khi ta gọi phương thức get (ví dụ: `post.getComments()`).
> 
> **Áp dụng trong dự án**: Em cấu hình mặc định quan hệ `@ManyToOne` và `@OneToMany` là **Lazy Loading** (ví dụ: tác giả và danh mục trong `Post` được cấu hình `fetch = FetchType.LAZY`). 
> *Lý do:* Khi hiển thị danh sách 10 hay 20 bài viết ngoài trang chủ, em không cần phải tải toàn bộ thông tin chi tiết hoặc danh sách bình luận của từng bài viết đó. Việc tải lười giúp giảm thiểu số lượng câu lệnh SQL sinh ra, tránh quá tải RAM của Server và nâng cao đáng kể tốc độ phản hồi API.

---

### ❓ Câu 6: Lỗi "N+1 Queries" trong Spring Data JPA là gì? Em xử lý nó như thế nào?
> **💡 Trả lời:**
> - **Lỗi N+1 Queries** xảy ra khi ta sử dụng Lazy Loading. Ví dụ: Ta thực hiện 1 câu lệnh SQL để lấy danh sách $N$ bài viết (`SELECT * FROM posts`). Sau đó, để lấy tên tác giả của từng bài viết trong vòng lặp, JPA phải thực hiện thêm $N$ câu lệnh `SELECT` nữa để lấy thông tin của từng User tương ứng. Tổng cộng mất $1 + N$ câu lệnh truy vấn DB.
> - **Cách khắc phục trong dự án**:
>   1. Sử dụng kỹ thuật **Fetch Join** trong câu truy vấn JPQL:
>      ```java
>      @Query("SELECT p FROM Post p JOIN FETCH p.author JOIN FETCH p.category")
>      ```
>      Câu lệnh này ép buộc Hibernate thực hiện 1 câu lệnh `INNER JOIN` duy nhất để lấy cả Post, Author và Category lên cùng lúc.
>   2. Sử dụng `@EntityGraph` của Spring Data JPA để định nghĩa các trường cần eager load động tại thời điểm query.

---

### ❓ Câu 7: Em xử lý lỗi tập trung ở Backend như thế nào? Hãy giải thích cơ chế của `@RestControllerAdvice` và `@ExceptionHandler`.
> **💡 Trả lời:**
> Trong dự án, em xây dựng lớp xử lý ngoại lệ tập trung `GlobalExceptionHandler` sử dụng annotation `@RestControllerAdvice`:
> - Khi bất kỳ tầng nào (Controller, Service, Repository) ném ra một Exception (ví dụ: `ResourceNotFoundException`, `DuplicateResourceException`), thay vì để Server trả về trang lỗi mặc định của Tomcat (White Label Error Page với mã 500 kèm stacktrace), Exception đó sẽ được ném lên và chặn lại bởi `GlobalExceptionHandler`.
> - Tại đây, các phương thức được đánh dấu `@ExceptionHandler(TênException.class)` sẽ bắt lấy Exception tương ứng, đóng gói thông báo lỗi dưới dạng một cấu hình JSON chuẩn (gồm: thời gian, mã lỗi HTTP, thông điệp chi tiết) và trả về cho client.
> - Việc này giúp Frontend dễ dàng bắt được mã lỗi để hiển thị thông báo thân thiện cho người dùng, đồng thời che giấu stacktrace hệ thống để nâng cao tính bảo mật.

---

## 🔒 PHẦN 3: CƠ CHẾ BẢO MẬT & XÁC THỰC (SPRING SECURITY, SESSION, COOKIE)

### ❓ Câu 8: Hệ thống của em đang sử dụng cơ chế xác thực nào (JWT hay Session-based)? Hãy giải thích cơ chế hoạt động của nó từ lúc người dùng đăng nhập đến các request tiếp theo.
> **💡 Trả lời:**
> Hệ thống của em sử dụng cơ chế xác thực **Session-based Authentication** truyền thống kết hợp với Cookie.
> **Luồng hoạt động cụ thể:**
> 1. **Đăng nhập**: Frontend gửi request `POST /api/auth/login` chứa thông tin đăng nhập lên Backend.
> 2. **Tạo Session**: Backend xác thực tài khoản qua database. Nếu thành công, Backend tạo ra một phiên làm việc (Session) được lưu trữ trên bộ nhớ Server và cấp cho Session này một mã định danh duy nhất là **`JSESSIONID`**.
> 3. **Trả Cookie**: Backend trả mã `JSESSIONID` này về trình duyệt khách hàng thông qua Header `Set-Cookie`.
> 4. **Các request tiếp theo**: Trình duyệt của client tự động lưu trữ Cookie này và đính kèm `JSESSIONID` vào Header của mọi request API gửi lên Backend sau đó. Backend đọc ID này, đối chiếu với Session đang lưu trữ trên Server để nhận diện người dùng và kiểm tra quyền hạn.

---

### ❓ Câu 9: Tại sao em lại cấu hình Spring Security phối hợp với Interceptor (`AdminInterceptor`, `UserInterceptor`)? Chúng hoạt động bổ trợ nhau như thế nào?
> **💡 Trả lời:**
> Đây là thiết kế bảo vệ 2 lớp (Layered Security):
> 1. **Spring Security (Tầng Filter)**: Hoạt động trước khi request đi vào bộ định tuyến `DispatcherServlet` của Spring MVC. Nó đảm nhận kiểm tra tính hợp lệ của Session, phân quyền URL cấp cao (ví dụ: chặn toàn bộ request `/api/blog/admin/**` nếu không có quyền `ROLE_ADMIN`).
> 2. **Interceptor (Tầng MVC)**: Hoạt động sau `DispatcherServlet`, ngay trước khi request đi vào phương thức xử lý của `Controller`. Interceptor kiểm tra thủ công sự tồn tại của biến Session `"loggedInUser"` (đã được set vào HttpSession lúc đăng nhập thành công).
> 
> **Sự bổ trợ**: Spring Security quản lý cấu trúc bảo mật hệ thống rộng (đăng nhập, CORS, phân quyền URL chung). Trong khi đó, Interceptor giúp dễ dàng truy xuất nhanh thực thể User thực tế từ Session, đưa thông tin đó vào ngữ cảnh xử lý của Controller mà không cần thực hiện các thao tác ép kiểu phức tạp từ Security Context, đồng thời đóng vai trò như một chốt chặn nghiệp vụ trực quan.

---

### ❓ Câu 10: Làm thế nào để Frontend (React) chạy ở cổng `5173` có thể gọi API tới Backend (Spring Boot) chạy ở cổng `8080` mà không bị lỗi CORS?
> **💡 Trả lời:**
> Do cơ chế bảo mật **Same-Origin Policy** của trình duyệt, các request gọi API khác cổng (Port) sẽ bị chặn lại và báo lỗi CORS (Cross-Origin Resource Sharing).
> Em đã giải quyết vấn đề này bằng cách cấu hình CORS trực tiếp trong lớp cấu hình `SecurityConfig` của Backend:
> 1. Đăng ký cho phép nguồn (Origin) từ Frontend: `http://localhost:5173` (hoặc cổng chạy Vite thực tế).
> 2. Cho phép các phương thức HTTP cần thiết: `GET`, `POST`, `PUT`, `DELETE`.
> 3. **Quan trọng nhất**: Bật thuộc tính `.allowCredentials(true)` để cho phép trình duyệt gửi Cookie chứa `JSESSIONID` lên Server.
> 4. Phía Frontend, khi sử dụng fetch API hoặc Axios, phải cấu hình thêm tùy chọn `credentials: 'include'` (hoặc `withCredentials: true` với Axios). Nếu thiếu cấu hình này, cookie sẽ không được gửi đi và Backend sẽ luôn báo lỗi `401 Unauthorized`.

---

### ❓ Câu 11: Mật khẩu người dùng được lưu trữ và bảo vệ như thế nào? Giải thích cơ chế mã hóa BCrypt sử dụng trong hệ thống.
> **💡 Trả lời:**
> Mật khẩu của người dùng tuyệt đối không được lưu dưới dạng văn bản thuần (Plain Text). Em sử dụng thuật toán **BCrypt** (`BCryptPasswordEncoder`) để băm mật khẩu trước khi lưu vào database.
> **Cơ chế hoạt động của BCrypt:**
> 1. **Cơ chế Salt (Muối ngẫu nhiên)**: Với mỗi mật khẩu, BCrypt sẽ tự động sinh ra một chuỗi ký tự ngẫu nhiên (Salt) và gộp chung với mật khẩu trước khi thực hiện băm. Do đó, hai người dùng có cùng mật khẩu "123456" khi băm ra vẫn thu được hai chuỗi ký tự hoàn toàn khác nhau trong DB. Điều này ngăn chặn hoàn toàn hình thức tấn công tra cứu bảng băm sẵn (Rainbow Table Attack).
> 2. **Cơ chế Work Factor (Độ phức tạp tính toán)**: BCrypt cho phép cấu hình độ khó (độ dài vòng lặp băm). Việc này giúp tăng thời gian tính toán băm, làm chậm đáng kể quá trình dò mật khẩu bằng phương pháp Brute Force ngay cả khi hacker sở hữu phần cứng mạnh.

---

## 🎨 PHẦN 4: CÔNG NGHỆ FRONTEND (REACT, VITE, VANILLA CSS)

### ❓ Câu 12: Tại sao em lại sử dụng Vite để khởi tạo dự án React thay vì sử dụng Create React App (CRA) truyền thống?
> **💡 Trả lời:**
> Em sử dụng Vite vì nó mang lại hiệu năng vượt trội so với Create React App (sử dụng Webpack):
> 1. **Tốc độ khởi động Server Dev cực nhanh**: Webpack phải đóng gói (bundle) toàn bộ ứng dụng trước khi khởi chạy. Vite tận dụng cơ chế **ES Modules gốc** (Native ESM) của trình duyệt hiện đại, chỉ tải và biên dịch file nào được trình duyệt yêu cầu, giúp server khởi chạy gần như lập tức.
> 2. **Hot Module Replacement (HMR) tức thời**: Khi thay đổi code ở một component, Vite cập nhật thay đổi đó lên trình duyệt ngay lập tức mà không làm mất trạng thái của ứng dụng và không cần tải lại toàn bộ trang.
> 3. **Hiệu suất Build tối ưu**: Khi đóng gói sản phẩm (Production Build), Vite sử dụng **Rollup** - một công cụ đóng gói hiện đại giúp tạo ra các file phân tách (code-splitting) tối ưu dung lượng hơn nhiều so với CRA.

---

### ❓ Câu 13: Em quản lý trạng thái đăng nhập (Authentication State) của người dùng ở phía Frontend React như thế nào để hiển thị thanh điều hướng (NavBar) phù hợp?
> **💡 Trả lời:**
> Trong Frontend:
> 1. Em lưu trữ thông tin người dùng hiện tại (`currentUser`) trong một State của React đặt tại component gốc (hoặc thông qua React Context API/Redux).
> 2. Khi ứng dụng React khởi chạy (component mount), hệ thống gọi một API kiểm tra thông tin cá nhân: `GET /api/blog/user/profile`.
>    - Nếu Backend trả về dữ liệu User (đang có Session hợp lệ), State `currentUser` sẽ được cập nhật bằng dữ liệu đó.
>    - Nếu Backend trả về lỗi `401 Unauthorized` (chưa đăng nhập), State `currentUser` được set về `null`.
> 3. Tại thanh điều hướng `NavBar`, em thực hiện render có điều kiện (Conditional Rendering):
>    - Nếu `currentUser == null`: Hiển thị nút "Đăng nhập" và "Đăng ký".
>    - Nếu `currentUser != null`: Ẩn nút đăng nhập, hiển thị Avatar người dùng, nút truy cập "Trang cá nhân", nút "Đăng xuất" và nút "Quản trị Admin" (nếu trường `currentUser.admin` có giá trị là `true`).

---

### ❓ Câu 14: Tại sao em chọn viết CSS thuần (Vanilla CSS) thay vì TailwindCSS hay Bootstrap?
> **💡 Trả lời:**
> Em chọn sử dụng Vanilla CSS vì:
> 1. **Khả năng kiểm soát tuyệt đối**: CSS thuần giúp em kiểm soát chi tiết từng thuộc tính hiển thị, bố cục linh hoạt và thiết kế các hiệu ứng chuyển động (micro-animations), kính mờ (glassmorphism), màu sắc gradient mượt mà mà không bị giới hạn bởi các class định sẵn của framework.
> 2. **Tối ưu hóa dung lượng**: Tránh việc phải tải về một thư viện CSS cồng kềnh với hàng ngàn class không sử dụng.
> 3. **Rèn luyện kỹ năng nền tảng**: Sử dụng CSS thuần giúp em hiểu sâu sắc về cách thức hoạt động của CSS Box Model, Flexbox, CSS Grid và Responsive Design (Media Queries), đây là các kiến thức cốt lõi vô cùng quan trọng của một lập trình viên Frontend.

---

## 🚀 PHẦN 5: CÁC CÂU HỎI TÌNH HUỐNG & TỐI ƯU HỆ THỐNG (NÂNG CAO)

### ❓ Câu 15: Nếu hệ thống của em có hàng triệu bài viết và hàng triệu người dùng truy cập cùng lúc, hệ thống sẽ gặp các vấn đề gì và em sẽ tối ưu hóa như thế nào ở cả Backend, Database và Frontend?
> **💡 Trả lời:**
> Khi hệ thống mở rộng quy mô lớn, các điểm nghẽn (Bottlenecks) thường xảy ra ở Database và CPU Server Backend. Em đề xuất các phương án tối ưu sau:
> 
> **1. Tối ưu hóa Database (MySQL):**
> - **Đánh chỉ mục (Indexing)**: Tạo Index cho các cột thường xuyên dùng để tìm kiếm, lọc hoặc sắp xếp như `slug`, `title`, `created_at`.
> - **Phân trang ở DB**: Đảm bảo toàn bộ API danh sách đều thực hiện phân trang ở tầng Database (`Pageable` trong Spring Data JPA) thay vì lấy hết dữ liệu lên RAM rồi mới phân trang.
> - **Tách đọc ghi (Read/Write Splits)**: Cấu hình mô hình MySQL Master-Slave (Master xử lý các lệnh thêm/sửa/xóa, Slave xử lý các lệnh đọc bài viết).
> 
> **2. Sử dụng Cơ chế Caching:**
> - Áp dụng **Redis Cache** ở Backend. Do các bài viết blog là dữ liệu ít khi thay đổi nhưng có tần suất đọc cực kỳ lớn, ta sẽ lưu nội dung bài viết và danh sách danh mục vào Redis. Khi độc giả truy cập, Backend lấy trực tiếp từ RAM của Redis trả về ngay lập tức, không cần thực thi câu lệnh SQL vào MySQL.
> 
> **3. Tối ưu hóa Backend (Spring Boot):**
> - Thay đổi Pool kết nối cơ sở dữ liệu (HikariCP) tăng số lượng connection tối đa.
> - Sử dụng CDN (Content Delivery Network) để lưu trữ các tài nguyên tĩnh như hình ảnh tải lên của bài viết, giảm tải băng thông cho server chính.
> 
> **4. Tối ưu hóa Frontend (React):**
> - Áp dụng **Lazy Loading cho Component** (dùng `React.lazy` và `Suspense`) để chia nhỏ file JS khi build, trang nào cần dùng mới tải file JS tương ứng, giúp giảm thời gian tải trang đầu tiên (FCP - First Contentful Paint).

---

### ❓ Câu 16: Em sinh chuỗi `slug` (URL thân thiện) cho bài viết như thế nào? Làm thế nào để đảm bảo tính duy nhất (unique) của `slug` trong cơ sở dữ liệu nếu hai bài viết có cùng tiêu đề?
> **💡 Trả lời:**
> 1. **Cách sinh slug**: Ở Backend, em viết một helper class để chuyển đổi tiêu đề tiếng Việt có dấu sang không dấu, chuyển chữ hoa thành chữ thường, loại bỏ các ký tự đặc biệt và thay thế khoảng trắng bằng dấu gạch ngang `-` (Ví dụ: *"Hướng dẫn học Spring Boot"* $\rightarrow$ *"huong-dan-hoc-spring-boot"*).
> 2. **Đảm bảo tính duy nhất**: 
>    - Cột `slug` trong bảng `posts` được cấu hình ràng buộc `UNIQUE` ở mức Database.
>    - Ở tầng Service, trước khi lưu bài viết mới, hệ thống gọi `postRepo.existsBySlug(slug)`.
>    - Nếu slug đã tồn tại (do trùng tiêu đề bài viết cũ), hệ thống sẽ tự động nối thêm một chuỗi ngẫu nhiên ngắn hoặc một số thứ tự tăng dần vào cuối slug (Ví dụ: *"huong-dan-hoc-spring-boot-1"* hoặc *"huong-dan-hoc-spring-boot-a8f2"*), sau đó kiểm tra lại cho đến khi đảm bảo duy nhất rồi mới lưu vào DB.

---

### ❓ Câu 17: Làm sao em phòng chống tấn công SQL Injection và XSS (Cross-Site Scripting) trong hệ thống này?
> **💡 Trả lời:**
> 1. **SQL Injection (Tấn công chèn mã SQL)**:
>    - Em sử dụng **Spring Data JPA (Hibernate)**. Các phương thức truy vấn mặc định hoặc sử dụng `@Query` đều tự động sử dụng **Prepared Statements** và tham số hóa (Parameterized Queries).
>    - Dữ liệu người dùng nhập vào sẽ được đối xử như là một giá trị tham số thuần túy chứ không bao giờ được nối trực tiếp vào chuỗi lệnh SQL, loại bỏ hoàn toàn nguy cơ SQL Injection.
> 2. **XSS (Tấn công chèn mã độc Javascript)**:
>    - Phía Backend: Sử dụng thư viện sanitize (như **Jsoup**) để làm sạch nội dung bài viết (do bài viết của Admin cho phép định dạng HTML) nhằm loại bỏ các thẻ nguy hiểm như `<script>`, `onerror`, `onload`.
>    - Phía Frontend: React mặc định tự động escape các dữ liệu được hiển thị trong cặp ngoặc nhọn `{}`. Nếu em có sử dụng thuộc tính `dangerouslySetInnerHTML` để hiển thị nội dung HTML của bài viết, em đã sử dụng thêm thư viện lọc mã độc phía client như **DOMPurify** để đảm bảo dữ liệu HTML được render hoàn toàn an toàn.

---

Chúc bạn có một buổi bảo vệ đồ án thành công rực rỡ! 🚀
