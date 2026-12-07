# PC Shop

Website demo bán linh kiện PC/Laptop với **React + Vite + JavaScript + Tailwind CSS 3**, **Express**, **MySQL**, `mysql2/promise` và session cookie lưu trong database. Giao diện chuyển từ 7 mẫu trong `templates`, dùng bảng màu của `templates/DESIGN.md`. Kết quả rà soát tại [TEMPLATE_AUDIT.md](TEMPLATE_AUDIT.md); phạm vi chức năng nằm trong [plan.md](plan.md).

## Chức năng

- Cửa hàng: danh mục, sản phẩm mới, tìm kiếm theo tên, lọc danh mục, sắp xếp giá, chi tiết và tồn kho.
- Tài khoản: đăng ký tài khoản khách hàng, đăng nhập, đăng xuất. Mật khẩu hash bcrypt, session cookie `httpOnly`, `sameSite=lax`.
- Giỏ hàng lưu `localStorage`: thêm, tăng/giảm, xóa; xử lý dữ liệu lưu hỏng và đối chiếu giá/tồn kho mới.
- Đặt hàng COD sau đăng nhập; xem các đơn hàng của chính mình và trạng thái giao hàng.
- Quản trị: CRUD danh mục, thêm/sửa/ẩn/hiện sản phẩm, quản lý đơn và dashboard.
- Doanh thu/top 5 chỉ tính đơn đã giao. Hủy đơn chưa giao hoàn kho đúng một lần trong transaction.

## 1. Chuẩn bị

- Node.js **22.12+** hoặc Node.js 24, npm.
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) đang chạy; schema dùng InnoDB và `utf8mb4`. Có thể dùng MariaDB của XAMPP để chạy demo.
- Trên máy Windows hiện tại đã có XAMPP ở `C:\xampp`. Mở **XAMPP Control Panel → Start MySQL** nếu muốn dùng database của XAMPP, rồi xác nhận cổng và tài khoản thực tế.
- Workspace hiện tại dùng instance MariaDB riêng tại `.local/mysql-data`, cổng **3307**. `backend/.env` đã trỏ tới cổng này. `npm.cmd --prefix backend run dev` tự kiểm tra và khởi động instance đó nếu chưa chạy; có thể chạy riêng `npm.cmd --prefix backend run db:start`. Dữ liệu được giữ lại khi đóng backend.

Các lệnh bên dưới chạy bằng PowerShell tại `E:\subject\vibe-code`. Dùng `npm.cmd` để tránh lỗi Execution Policy của `npm.ps1`; trên macOS/Linux dùng `npm`.

## 2. Cài dependencies và tạo cấu hình

```powershell
cd E:\subject\vibe-code
npm.cmd --prefix backend ci
npm.cmd --prefix frontend ci
npm.cmd --prefix backend run setup:env
```

`setup:env` tạo `backend/.env` từ `.env.example`, tự sinh `SESSION_SECRET` ngẫu nhiên và **giữ nguyên nếu file đã tồn tại**. Không commit `.env`.

Mở `backend/.env`, kiểm tra:

```dotenv
PORT=3001
FRONTEND_ORIGIN=http://localhost:5173
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=pc_shop
```

Điền đúng mật khẩu database của bạn. Với XAMPP mới cài, tài khoản thường là `root` và mật khẩu trống; dùng thông tin thực tế nếu đã thay đổi. Giữ `SESSION_SECRET` do script sinh và `NODE_ENV=development` khi chạy HTTP cục bộ. Không dùng cùng một `DB_NAME` với dự án khác.

Ví dụ trên dùng instance riêng của workspace. Nếu dùng MySQL/XAMPP khác, đặt `DB_PORT` đúng cổng của instance đó (thường là 3306) và tự khởi động dịch vụ. Script chỉ tự khởi động database workspace trên Windows khi cấu hình host local và cổng 3307; không điều khiển database khác. `.env.example` vẫn để mặc định MySQL 3306 cho máy mới.

## 3. Tạo database và dữ liệu mẫu

Khi database server đã chạy:

```powershell
npm.cmd --prefix backend run db:init
```

Script tạo database/bảng nếu chưa có và thêm **7 danh mục, 10 sản phẩm mẫu** khi toàn bộ bảng nghiệp vụ còn rỗng. Chạy lại không ghi đè sản phẩm. Sau đó đồng bộ tài khoản admin cố định được mô tả bên dưới; các tài khoản khách hàng cũ được giữ nguyên. Bảng `sessions` được tự tạo khi backend chạy.

Nếu muốn import SQL thủ công, mở MySQL CLI hoặc phpMyAdmin, tạo/chọn database `pc_shop` với charset `utf8mb4`, sau đó import `database/schema.sql`, rồi `database/seed.sql` **một lần trên database mới**. Các file SQL không tự chọn database. Với MySQL CLI trên Windows:

```sql
CREATE DATABASE pc_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pc_shop;
SOURCE E:/subject/vibe-code/database/schema.sql;
SOURCE E:/subject/vibe-code/database/seed.sql;
```

## 4. Tài khoản quản trị cố định

- Email: `quangvu37781@gmail.com`
- Mật khẩu: `123123`
- Đăng nhập tại **http://localhost:5173/admin/login**.

Backend tự đồng bộ tài khoản này khi khởi động hoặc chạy `db:init`. Mật khẩu được hash bcrypt trong database. Có thể chủ động đồng bộ lại bằng:

```powershell
npm.cmd --prefix backend run create-admin
```

Lệnh không nhận thông tin tài khoản mới; chỉ đồng bộ đúng email/mật khẩu ở trên. Nếu email đã có, cập nhật mật khẩu và quyền admin cho tài khoản đó. Các email admin khác không thể đăng nhập quản trị. Khách hàng tự tạo tài khoản tại **http://localhost:5173/register** (`POST /api/auth/register` chỉ tạo tài khoản khách hàng, không thể tạo admin); sau khi đăng ký sẽ tự đăng nhập và có thể đặt hàng.

`/admin/login` và toàn bộ `/admin/*` dùng giao diện quản trị riêng, không có header/footer cửa hàng. Đăng xuất admin trở về trang đăng nhập quản trị.

## 5. Khởi chạy

Giữ database server chạy. Mở **hai terminal** tại thư mục dự án:

Terminal 1 — backend:

```powershell
npm.cmd --prefix backend run dev
```

Terminal 2 — frontend:

```powershell
npm.cmd --prefix frontend run dev
```

- Cửa hàng: **http://localhost:5173**
- Quản trị: **http://localhost:5173/admin** — đăng nhập bằng tài khoản cố định ở trên.
- Kiểm tra kết nối backend/database: **http://localhost:3001/api/health** — trả về `{"ok":true}`.

Vite chuyển tiếp `/api` đến backend cổng 3001; các request dùng `credentials: 'include'`. Dùng đúng địa chỉ `localhost:5173` để khớp `FRONTEND_ORIGIN`. Dừng server bằng `Ctrl+C`.

Thử luồng: chọn sản phẩm → thêm vào giỏ → đặt hàng → đăng ký tài khoản mới (hoặc đăng nhập bằng tài khoản đã có) → nhập địa chỉ → xác nhận COD → xem đơn. Sau đó đăng nhập admin, mở Đơn hàng và chuyển `Chờ xác nhận → Đã xác nhận → Đang giao → Đã giao`, hoặc hủy đơn chưa giao.

## 6. Kiểm thử

Kết quả và môi trường kiểm thử đã chạy được ghi trong [TESTING.md](TESTING.md).

Backend và E2E yêu cầu database server đang chạy và tài khoản DB có quyền **CREATE/DROP DATABASE**, cùng quyền tạo bảng/trigger trong database test. Mỗi lần chạy tự sinh database `pc_shop_test_<uuid>` riêng và xóa khi kết thúc; không xóa database ứng dụng. Không cần khởi động backend/frontend trước khi chạy E2E.

```powershell
# API, phân quyền, session, transaction, tồn kho, thống kê, CLI
npm.cmd --prefix backend test

# Unit test giỏ hàng
npm.cmd --prefix frontend test

# Mua hàng + CRUD admin + đơn hàng + bố cục mobile trên trình duyệt
npm.cmd --prefix frontend run test:e2e
```

E2E tự build frontend production, khởi động API riêng ở cổng ngẫu nhiên và frontend preview ở **5174**, rồi dọn server/database khi xong. Nếu cổng 5174 đang dùng, hãy dừng tiến trình chiếm cổng trước. Không chạy đồng thời hai lượt E2E.

Trên máy hiện tại, cấu hình test tự tìm Cốc Cốc tại `C:\Program Files\CocCoc\Browser\Application\browser.exe`. Nếu dùng Chrome/Chromium khác, đặt biến môi trường `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` tới file thực thi. Trên máy không có trình duyệt tương thích, cài Chromium của Playwright một lần:

```powershell
cd frontend
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

Khi test lỗi, screenshot/trace được lưu trong `frontend/test-results`; có thể xem trace bằng `npx.cmd playwright show-trace <đường-dẫn-trace.zip>` từ thư mục frontend.

## 7. Build và xem bản production cục bộ

```powershell
npm.cmd --prefix frontend run build
npm.cmd --prefix backend start
```

Ở terminal khác:

```powershell
npm.cmd --prefix frontend run preview
```

Preview cũng dùng **http://localhost:5173**. Dừng dev frontend trước để tránh trùng cổng. Kết quả build nằm trong `frontend/dist`. Khi triển khai thật, phục vụ frontend với SPA fallback về `index.html`, chuyển tiếp `/api` đến Express, cấu hình `FRONTEND_ORIGIN` đúng domain, dùng HTTPS và `NODE_ENV=production` để cookie có `secure`. Chỉ đặt `TRUST_PROXY=1` nếu Express nằm sau đúng một reverse proxy tin cậy. Vite preview chỉ phục vụ kiểm tra cục bộ.

## Quy tắc dữ liệu

- Client chỉ gửi mã sản phẩm và số lượng. Backend đọc lại giá/tồn kho, gộp mã trùng, khóa sản phẩm theo thứ tự ID và tạo đơn trong một transaction.
- `order_items` giữ tên/giá tại thời điểm mua; thay đổi hoặc ẩn sản phẩm không làm đổi đơn cũ.
- Trạng thái chỉ đi tiến: `pending → confirmed → shipping → delivered`. Có thể chuyển từ `pending`, `confirmed`, `shipping` sang `cancelled`; không mở lại đơn đã giao/hủy.
- Hủy lặp lại cùng trạng thái trả thành công nhưng không hoàn kho lần nữa. Đơn được khóa trước khi kiểm tra/chuyển trạng thái.
- Không xóa danh mục còn sản phẩm, kể cả sản phẩm đã ẩn. Có thể sửa sản phẩm để chuyển danh mục hoặc hiện lại sản phẩm.
- Sản phẩm chưa có URL ảnh dùng ảnh minh họa danh mục lấy từ mẫu, lưu cục bộ tại `frontend/public/template-assets`. Có thể nhập URL `http/https` trong trang quản trị; ảnh lỗi tự hiện icon thay thế theo bảng màu chung.
- Không có thanh toán online, phí vận chuyển, voucher, upload ảnh hoặc các tính năng ngoài kế hoạch. Đây là dự án học tập/demo.

## Cấu trúc

```text
backend/
  src/             # Express app, MySQL pool, middleware, REST routes
  scripts/         # setup:env, db:init, create-admin
  test/            # API integration tests và database fixture riêng
database/
  schema.sql
  seed.sql
frontend/
  src/
    components/    # Layout, modal, feedback, product/order UI
    context/       # Auth và giỏ hàng
    hooks/         # Tải API và đối chiếu giỏ với dữ liệu hiện tại
    pages/         # Storefront và admin
    services/      # fetch wrapper
    utils/         # localStorage, định dạng tiền/trạng thái
  test/            # Unit + Playwright E2E
  scripts/         # E2E runner tự tạo và dọn môi trường
```

## Xử lý lỗi thường gặp

| Lỗi | Cách xử lý |
| --- | --- |
| `ECONNREFUSED` / không kết nối database | Với workspace này, dùng `DB_PORT=3307` và chạy `npm.cmd --prefix backend run db:start`, sau đó chạy lại backend. Với MySQL riêng, khởi động dịch vụ và đặt đúng `DB_HOST`/`DB_PORT`. |
| `Access denied` | Kiểm tra `DB_USER`, `DB_PASSWORD`, quyền truy cập và quyền tạo database khi chạy `db:init`/test. |
| `Unknown database` / thiếu bảng | Chạy `npm.cmd --prefix backend run db:init` sau khi sửa `.env`. |
| `SESSION_SECRET` không hợp lệ | Chạy `setup:env` nếu chưa có `.env`; nếu đã có, tạo chuỗi ngẫu nhiên ít nhất 32 ký tự và điền lại. Không giữ giá trị mẫu. |
| Cổng 3001/5173 đã dùng | Dừng server trùng cổng. Nếu đổi backend port, đặt `API_TARGET` tương ứng trước khi chạy frontend. Nếu đổi frontend port, sửa `FRONTEND_ORIGIN` tương ứng và restart backend. |
| Đăng nhập xong vẫn chưa có phiên / lỗi origin | Dùng cùng hostname trong URL và `FRONTEND_ORIGIN`; local HTTP dùng `NODE_ENV=development`. Không bật `secure` cookie trên HTTP. |
| Giá/tồn kho thay đổi khi đặt | Tải lại giỏ hàng và điều chỉnh số lượng; giá trong đơn luôn do backend lấy từ DB. |
