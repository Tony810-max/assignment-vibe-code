# PLAN.MD — Website bán linh kiện PC/Laptop (React Version)

> Mục tiêu: Project học tập/demo đơn giản, có giao diện khách hàng và quản trị. Làm đúng các chức năng cơ bản, không thêm kiến trúc hoặc thư viện không cần thiết.

---

## 1. Công nghệ

- **Frontend:** React 18/19 + Vite + JavaScript + React Router DOM (`react-router-dom`); CSS thuần.
- **Backend:** Node.js + Express.js + JavaScript.
- **Database:** MySQL, truy vấn bằng `mysql2/promise` (SQL trực tiếp với placeholder `?`).
- **Đăng nhập:** `express-session` + cookie phiên đăng nhập (`httpOnly`, `sameSite=lax`, không dùng JWT/token). Lưu session trong MySQL bằng `express-mysql-session` để phiên không mất khi restart server.
- **Mật khẩu:** `bcryptjs` để hash và kiểm tra mật khẩu.
- **API:** REST API, frontend gọi bằng `fetch` native với `credentials: 'include'`.
- **Ảnh sản phẩm:** Nhập URL ảnh (không cần chức năng upload file).
- **Giỏ hàng:** `localStorage` trên trình duyệt (quản lý qua Custom Hook / Context API hoặc helper `utils/cart.js`).
- **Thanh toán:** COD (thanh toán khi nhận hàng), không tích hợp cổng thanh toán online.

> **Ràng buộc:** Không dùng TypeScript, Redux/Zustand, Axios, Prisma, JWT, Redis, Docker, microservices, voucher, đánh giá, chat hoặc các tính năng nâng cao ngoài phạm vi.

---

## 2. Chức năng hệ thống

### A. Khách hàng (Storefront)
1. **Trang chủ:** Banner nổi bật, hiển thị danh mục linh kiện và một số sản phẩm mới/bán chạy.
2. **Danh sách sản phẩm:** Tìm kiếm theo tên sản phẩm, lọc theo danh mục, sắp xếp giá thấp → cao / cao → thấp.
3. **Chi tiết sản phẩm:** Tên, ảnh, giá, mô tả, tồn kho thực tế, nút chọn số lượng và thêm vào giỏ hàng.
4. **Giỏ hàng:** Xem sản phẩm đã chọn, tăng/giảm số lượng, xóa sản phẩm, tính tổng tiền; đồng bộ `localStorage`.
5. **Tài khoản:** Đăng ký (chỉ tạo tài khoản khách hàng), đăng nhập, đăng xuất, lưu session cookie an toàn.
6. **Đặt hàng COD:** Nhập tên người nhận, số điện thoại, địa chỉ giao hàng; yêu cầu đăng nhập trước khi checkout.
7. **Đơn hàng của tôi:** Danh sách các đơn hàng đã đặt và theo dõi trạng thái đơn hàng (`pending`, `confirmed`, `shipping`, `delivered`, `cancelled`).

### B. Quản trị viên (Admin Portal)
1. **Tài khoản và layout:** Admin cố định `quangvu37781@gmail.com` / `123123`, tự đồng bộ bằng bcrypt khi backend khởi động hoặc chạy `db:init`. Không tạo admin tùy ý. `/admin/login` có giao diện riêng; `/admin/*` không dùng header/footer client. Chỉ email admin được chỉ định có quyền quản trị.
2. **Dashboard tổng quan:**
   - Tổng số đơn hàng.
   - Tổng doanh thu (chỉ tính từ đơn **đã giao** - `delivered`).
   - Top 5 sản phẩm bán chạy nhất (chỉ tính từ đơn **đã giao** - `delivered`).
3. **CRUD Danh mục:**
   - Thêm danh mục mới.
   - Xem, sửa tên danh mục.
   - Xóa danh mục (khóa quy tắc: không cho phép xóa danh mục khi vẫn còn sản phẩm liên kết).
4. **CRUD Sản phẩm:**
   - Thêm sản phẩm mới (Tên, danh mục, giá niêm yết, số lượng tồn kho, URL ảnh, mô tả).
   - Xem danh sách và sửa thông tin sản phẩm.
   - Xóa mềm (sử dụng cờ `is_active = 0` để ẩn sản phẩm, giữ nguyên dữ liệu cho các đơn hàng cũ).
5. **Quản lý đơn hàng:**
   - Xem toàn bộ danh sách đơn hàng và lọc theo trạng thái.
   - Xem chi tiết từng đơn hàng (thông tin người nhận, danh sách linh kiện kèm giá lúc đặt mua, tổng tiền).
   - Cập nhật trạng thái đơn hàng: `pending` (Chờ xác nhận) → `confirmed` (Đã xác nhận) → `shipping` (Đang giao) → `delivered` (Đã giao) / `cancelled` (Đã hủy).
   - Quy tắc hoàn kho: Khi hủy đơn hàng chưa giao, hệ thống tự động hoàn lại số lượng tồn kho cho các sản phẩm đúng một lần duy nhất.

---

## 3. Thiết kế Cơ sở dữ liệu (MySQL)

Bao gồm 5 bảng cốt lõi (và 1 bảng `sessions` do `express-mysql-session` tự động quản lý):

```sql
-- 1. Bảng người dùng
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Bảng danh mục linh kiện
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- 3. Bảng sản phẩm
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(200) NOT NULL,
  price DECIMAL(12,0) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  image_url TEXT,
  description TEXT,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- 4. Bảng đơn hàng
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  receiver_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(255) NOT NULL,
  total_amount DECIMAL(12,0) NOT NULL,
  status ENUM('pending', 'confirmed', 'shipping', 'delivered', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 5. Bảng chi tiết đơn hàng
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NULL,
  product_name VARCHAR(200) NOT NULL,
  price DECIMAL(12,0) NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);
```

---

## 4. Cấu trúc thư mục dự án (React + Express)

```text
pc-shop/
├── frontend/
│   ├── src/
│   │   ├── components/       # Header.jsx, Footer.jsx, ProductCard.jsx...
│   │   ├── pages/            # Hoặc views/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   └── admin/       # Dashboard.jsx, Products.jsx, Categories.jsx, Orders.jsx
│   │   ├── context/          # AuthContext.jsx (quản lý user & session tiện lợi)
│   │   ├── router/           # AppRoutes.jsx hoặc cấu hình trong App.jsx
│   │   ├── services/api.js   # Wrapper fetch API chuẩn credentials: 'include'
│   │   ├── utils/cart.js     # Quản lý localStorage giỏ hàng
│   │   ├── App.jsx
│   │   ├── index.css         # CSS thuần
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── db.js              # Pool kết nối MySQL bằng mysql2/promise
│   │   ├── middleware/auth.js # requireLogin, requireAdmin
│   │   ├── routes/           # auth.js, categories.js, products.js, orders.js, dashboard.js
│   │   └── app.js            # Express app, session middleware, route bindings
│   ├── scripts/createAdmin.js # Script CLI tạo tài khoản Admin ban đầu
│   ├── .env.example
│   └── package.json
├── database/
│   ├── schema.sql            # DDL tạo bảng
│   └── seed.sql              # Dữ liệu ban đầu (danh mục & linh kiện mẫu)
├── plan.md
└── README.md
```

---

## 5. Danh sách REST API

| Method | Endpoint | Quyền | Mục đích |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Đăng ký tài khoản khách hàng (role luôn là `customer`, tự đăng nhập sau khi tạo) |
| `POST` | `/api/auth/login` | Public | Đăng nhập hệ thống (tạo session cookie) |
| `POST` | `/api/auth/logout` | Login | Đăng xuất (xóa session) |
| `GET` | `/api/auth/me` | Login | Lấy thông tin user hiện tại trong phiên |
| `GET` | `/api/categories` | Public | Lấy toàn bộ danh mục linh kiện |
| `POST` | `/api/categories` | Admin | Thêm danh mục mới |
| `PUT` | `/api/categories/:id` | Admin | Sửa tên danh mục |
| `DELETE` | `/api/categories/:id` | Admin | Xóa danh mục (chặn nếu còn sản phẩm) |
| `GET` | `/api/products` | Public | Lấy danh sách linh kiện (`?search=&categoryId=&sort=`) |
| `GET` | `/api/products/:id` | Public | Chi tiết 1 sản phẩm |
| `POST` | `/api/products` | Admin | Thêm sản phẩm mới |
| `PUT` | `/api/products/:id` | Admin | Cập nhật thông tin sản phẩm |
| `DELETE` | `/api/products/:id` | Admin | Ẩn sản phẩm (`is_active = 0`) |
| `POST` | `/api/orders` | Login | Đặt hàng COD (kiểm tra tồn kho & tính lại giá trên DB) |
| `GET` | `/api/orders/my` | Login | Danh sách đơn hàng của user đăng nhập |
| `GET` | `/api/admin/orders` | Admin | Toàn bộ danh sách đơn hàng hệ thống |
| `GET` | `/api/admin/orders/:id` | Admin | Chi tiết đơn hàng và các mặt hàng |
| `PATCH` | `/api/admin/orders/:id/status` | Admin | Cập nhật trạng thái đơn (hoàn kho nếu hủy) |
| `GET` | `/api/admin/dashboard` | Admin | Thống kê: tổng đơn, doanh thu, top 5 bán chạy (đơn delivered) |

---

## 6. Kế hoạch triển khai (Checklist Tech Tasks - React Edition)

### Phase 1 — Khởi tạo dự án
- [x] **TASK-01:** Khởi tạo `frontend` (Vite + React JavaScript), cài đặt `react-router-dom`, dựng layout Header/Footer cho Storefront và Sidebar cho Admin bằng CSS thuần.
- [x] **TASK-02:** Khởi tạo `backend` Express, cấu hình `mysql2/promise`, `dotenv`, CORS (`credentials: true`), tích hợp `express-session` & `express-mysql-session`.
- [x] **TASK-03:** Soạn thảo `database/schema.sql`, `database/seed.sql` và script CLI `createAdmin.js`.

### Phase 2 — Xác thực & Phân quyền
- [x] **TASK-04:** API đăng nhập/đăng xuất/me, hash bcrypt, middleware `requireLogin`/`requireAdmin`; API đăng ký từng bị khóa theo yêu cầu cập nhật 11/11/2026, đã mở lại chỉ cho khách hàng (TASK-29).
- [x] **TASK-05:** `AuthContext.jsx`, trang đăng nhập khách hàng và `/admin/login` riêng; bảo vệ Checkout, MyOrders và Admin. `/register` từng chuyển về đăng nhập, nay là trang đăng ký khách hàng (TASK-29).

### Phase 3 — Quản lý Sản phẩm & Danh mục
- [x] **TASK-06:** Viết API public danh mục và sản phẩm (tìm kiếm, lọc danh mục, sắp xếp giá asc/desc).
- [x] **TASK-07:** Dựng các trang React Storefront: `Home.jsx`, `Products.jsx`, `ProductDetail.jsx` với responsive cơ bản.
- [x] **TASK-08:** Viết API admin CRUD danh mục và sản phẩm (kiểm tra ràng buộc khóa ngoại khi xóa danh mục, xóa mềm sản phẩm).
- [x] **TASK-09:** Dựng các trang React Admin: `Categories.jsx` và `Products.jsx` (bảng dữ liệu, modal thêm/sửa, nút ẩn/xóa).

### Phase 4 — Giỏ hàng & Đặt hàng COD
- [x] **TASK-10:** Xây dựng module giỏ hàng React với `localStorage` qua helper/hook (thêm, tăng giảm số lượng, xóa món, tính tổng tạm tính).
- [x] **TASK-11:** Viết API `POST /api/orders` với MySQL Transaction: đọc lại giá và tồn kho từ DB, chặn mua quá tồn kho, trừ stock và tạo `orders` + `order_items`.
- [x] **TASK-12:** Dựng giao diện React: `Cart.jsx`, form đặt hàng COD (`Checkout.jsx`) và trang `MyOrders.jsx`.

### Phase 5 — Quản lý đơn hàng & Dashboard Admin
- [x] **TASK-13:** Viết API admin xem đơn, chi tiết đơn và cập nhật trạng thái đơn hàng (xử lý hoàn kho an toàn khi hủy đơn).
- [x] **TASK-14:** Dựng giao diện React `Orders.jsx` (bảng đơn hàng, panel xem chi tiết, dropdown cập nhật trạng thái).
- [x] **TASK-15:** Viết API và giao diện `Dashboard.jsx` Admin: thẻ tổng đơn, tổng doanh thu đơn đã giao, bảng Top 5 sản phẩm bán chạy.

### Phase 6 — Tối ưu & Hướng dẫn
- [x] **TASK-16:** Kiểm thử toàn diện luồng khách hàng & admin trên React app, xử lý loading/thông báo lỗi/thành công.
- [x] **TASK-17:** Soạn tài liệu `README.md` hướng dẫn cài đặt, import SQL, tạo admin và khởi chạy frontend (Vite React)/backend.

---

### Phase 7 — Cập nhật UI/UX và quản trị (11/11/2026)

- [x] **TASK-18:** Thiết kế lại trang chủ với hero xanh đậm, thông tin mua hàng và thẻ danh mục có hình SVG riêng theo loại linh kiện; trạng thái hover/focus và lưới responsive.
- [x] **TASK-19:** Đồng bộ giao diện danh sách/chi tiết sản phẩm, giỏ hàng, checkout, lịch sử đơn, đăng nhập, footer, biểu mẫu và modal qua `frontend/src/theme.css`.
- [x] **TASK-20:** Tách `/admin/login` khỏi StoreLayout; làm mới sidebar, tài khoản, breadcrumb, bảng quản lý và dashboard. Thêm lối tắt quản lý và đăng xuất admin.
- [x] **TASK-21:** Tắt đăng ký ở UI và API. Bỏ trang Register; không cho CLI tạo tài khoản tùy ý. Giữ tài khoản khách hàng cũ. (Đã thay đổi ở TASK-29: đăng ký khách hàng được mở lại; CLI vẫn không tạo tài khoản tùy ý.)
- [x] **TASK-22:** Đồng bộ duy nhất admin `quangvu37781@gmail.com` / `123123` khi khởi động, `db:init` hoặc `create-admin`; hash bcrypt, không gửi mật khẩu/hash về client. Chặn quyền admin của email khác.
- [x] **TASK-23:** Cập nhật kiểm thử API và E2E theo luồng không đăng ký; kiểm tra mật khẩu 6 ký tự, đăng xuất, redirect admin, mobile và không có header/footer client.

Các file mới: `HardwareArt.jsx` (minh họa SVG và phân loại), `theme.css` (giao diện chung), `fixedAdmin.js` (đồng bộ admin) và `plad.md` (đường dẫn tới kế hoạch này theo tên người dùng yêu cầu).

- [x] **TASK-24 (11/11/2026):** Sửa lỗi backend `ECONNREFUSED 127.0.0.1:3306`: cấu hình `.env` dùng đúng instance workspace cổng 3307. Thêm `scripts/startLocalDatabase.js`, lệnh `db:start` và hook `predev` tự kiểm tra/khởi động database local trước khi chạy dev. Không thay đổi dữ liệu hay dịch vụ MySQL khác.

### Phase 8 — Chuyển đổi templates và sửa CSS (13/11/2026)

- [x] **TASK-25:** Chuyển đủ 7 HTML trong `templates` sang JSX và component tương ứng; giữ cấu trúc giao diện mẫu, phân tách admin/client và nối API hiện có.
- [x] **TASK-26:** Dùng bảng màu chung từ `templates/DESIGN.md`; `design-tokens.css` là nguồn cho cả CSS và Tailwind. Bỏ UI cũ `theme.css`, `HardwareArt`, `Brand`, `Icon` (thay thế phần UI của Phase 7).
- [x] **TASK-27:** Sửa Vite/PostCSS/Tailwind để chạy từ thư mục gốc hoặc frontend; sửa CSS icon và tràn bố cục mobile. Lưu font/ảnh mẫu cục bộ.
- [x] **TASK-28:** Rà soát đủ các màn ở 390/768/1280/1440px; chạy 15 kiểm thử backend, 4 kiểm thử frontend, 8 bài E2E và build production. Bổ sung báo cáo [TEMPLATE_AUDIT.md](TEMPLATE_AUDIT.md).

### Phase 9 — Đăng ký tài khoản khách hàng (07/12/2026)

- [x] **TASK-29:** Mở lại đăng ký chỉ cho khách hàng: `POST /api/auth/register` tạo tài khoản role `customer` duy nhất (bỏ qua `role` trong request body), hash bcrypt, email trùng trả 409, tự đăng nhập sau khi tạo. Thêm trang `/register` và link "Đăng ký" trên trang đăng nhập khách hàng; `/admin/login` không có link đăng ký và vẫn chỉ chấp nhận tài khoản admin cố định.

## 7. Các quy tắc quan trọng cần tuân thủ

1. **Bảo mật Session:** Tuyệt đối không dùng JWT; dùng cookie session `httpOnly`, `sameSite=lax`. Không lưu mật khẩu hoặc token trong localStorage.
2. **SQL Injection:** Luôn dùng câu lệnh truy vấn có tham số (`?`) qua `mysql2/promise`.
3. **Toàn vẹn dữ liệu đơn hàng:** Backend luôn đọc lại giá niêm yết và số lượng tồn kho từ database khi checkout; không tin cậy giá gửi lên từ client.
4. **Xử lý tồn kho:** Sử dụng database transaction khi tạo đơn hoặc hủy đơn để tránh tình trạng race condition/trừ âm kho.
5. **Thống kê chính xác:** Doanh thu và top 5 sản phẩm bán chạy trên Dashboard chỉ được tính toán dựa trên các đơn có trạng thái `delivered`.
6. **React Minimal:** Dùng React thuần với Hooks tiêu chuẩn (`useState`, `useEffect`, `useContext`) và React Router DOM, không đưa vào các thư viện state management phức tạp (Redux/Zustand) để giữ dự án nhẹ nhàng, dễ học và dễ bảo trì.

---

## 8. Prompt khởi động cho Codex / Cursor

> Đọc file `plan.md` và thực hiện lần lượt từng TASK theo thứ tự. Đây là project học tập nhỏ dùng stack **React (Vite + JS + React Router DOM) + Node.js Express + MySQL**. Giữ code đơn giản, dễ hiểu, không thêm JWT, TypeScript, Redux, ORM, Docker. Mỗi lần chỉ làm 1 TASK, chạy kiểm tra cơ bản, sau đó đánh dấu hoàn thành trong `plan.md` và tóm tắt thay đổi. Bắt đầu từ TASK-01.
