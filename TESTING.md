# Báo cáo kiểm thử

Ngày cập nhật kiểm thử: **13/11/2026**.

## Môi trường

- Windows, Node.js 24.21.0.
- React 19.3.1, Vite 7.3.7, Express 5.3.0, mysql2 3.24.6.
- Database kiểm thử: **MariaDB 10.4.32** từ XAMPP, InnoDB, cổng riêng 3307, dữ liệu riêng trong workspace.
- Trình duyệt: Chromium qua Cốc Cốc 154, chạy headless bằng Playwright.
- Frontend trong E2E được build ở chế độ production.

**Giới hạn:** các bài tích hợp đã chạy trên MariaDB tương thích giao thức MySQL; chưa chạy trực tiếp trên MySQL 8. Tất cả database kiểm thử được tạo riêng với tên ngẫu nhiên và dọn sau mỗi lượt.

## Kết quả

| Nhóm | Kết quả |
| --- | --- |
| Backend integration | **15/15 đạt** |
| Unit test giỏ hàng và thiết kế | **4/4 đạt** |
| Playwright E2E | **8/8 đạt** |
| Build production | Thành công |
| Khởi động backend và Vite dev/API proxy (09/11) | Thành công; `/api/health` trả `{"ok":true}` |
| `npm audit` backend (09/11, không chạy lại trong đợt UI) | 0 lỗ hổng được báo cáo |
| `npm audit` frontend (09/11, không chạy lại trong đợt UI) | 0 lỗ hổng được báo cáo |

## Backend

Đợt 13/11 bổ sung đối chiếu 7 mẫu, kiểm tra CSS/ảnh/font cục bộ và bố cục ở 390/768/1280/1440 px. Đã sửa lỗi root/config phụ thuộc thư mục chạy, CSS icon ghi đè utility và tràn giỏ hàng/header. Kết quả và giới hạn đối chiếu xem [TEMPLATE_AUDIT.md](TEMPLATE_AUDIT.md).

1. Đăng ký tạo tài khoản khách hàng (role luôn là `customer` kể cả khi client gửi `role: admin`), tự đăng nhập sau khi tạo; email trùng trả 409, dữ liệu sai trả 400; admin cố định đăng nhập được bằng mật khẩu 6 ký tự, email không phân biệt hoa/thường, mật khẩu được hash, không trả hash về client, cookie HttpOnly/SameSite, đăng xuất và mật khẩu sai.
2. Request chưa đăng nhập bị chặn; khách hàng không có quyền admin; admin dùng email khác bị từ chối đăng nhập; chặn origin ghi dữ liệu không được phép và sai Content-Type.
3. Session đọc lại được khi dựng app/session store mới dùng cùng database và secret.
4. Tìm kiếm, lọc, sắp xếp; từ khóa có ký tự SQL không vượt truy vấn; kiểm tra tham số không hợp lệ.
5. CRUD danh mục, tên trùng, khóa ngoại không cho xóa danh mục còn sản phẩm kể cả sản phẩm đã ẩn.
6. CRUD sản phẩm, validation giá/tồn/URL/danh mục, xóa mềm, hiện lại, tạo sản phẩm ẩn.
7. Checkout gộp ID trùng, bỏ qua giá/tổng giả từ client, giữ tên/giá lúc mua sau khi sửa hoặc ẩn sản phẩm.
8. Giỏ rỗng, số lượng sai, vượt tồn, sản phẩm ngừng bán hoặc không tồn tại không tạo đơn hay trừ kho.
9. Hai checkout cùng mua chiếc cuối: một thành công, một bị từ chối; tồn kho không âm.
10. Ba request hủy đồng thời và hủy lặp lại: hoàn kho đúng một lần, kể cả sản phẩm đã ẩn.
11. Hủy đơn đã xác nhận/đang giao hoàn kho; không mở lại đơn hủy.
12. Gây lỗi database khi ghi dòng chi tiết thứ hai: stock, đơn và chi tiết đã ghi trước đó đều rollback.
13. Top 5 xếp theo số lượng của đơn đã giao, bỏ qua số lượng lớn trong đơn chờ.
14. Chặn nhảy trạng thái/hủy đơn đã giao; doanh thu chỉ cộng khi đã giao; lọc trạng thái; khách chỉ xem đơn của mình.
15. CLI chỉ đồng bộ admin được chỉ định, không thêm email được truyền qua stdin; `db:init` không seed lại database đang có dữ liệu.

## Giao diện và giỏ hàng

- Unit: gộp số lượng, giới hạn tồn kho, số lượng không hợp lệ, localStorage hỏng/bị chặn và ID trùng.
- E2E khách: tìm/lọc/sắp xếp, chi tiết, thêm/tăng/giảm giỏ, tải lại vẫn còn giỏ, chuyển tới đăng nhập bằng tài khoản fixture đã có khi checkout, đặt COD thành công, lịch sử đơn, session sau tải lại, chặn quyền admin. Trang đăng nhập có link sang trang đăng ký khách hàng.
- E2E admin: modal thêm/sửa danh mục và sản phẩm, ẩn sản phẩm, chặn xóa danh mục còn sản phẩm, xóa danh mục rỗng, chi tiết đơn, xác nhận/giao/hủy, lọc đơn và dashboard.
- Mobile 390×844: menu, trang chủ/sản phẩm/chi tiết/giỏ/tài khoản, không tràn ngang toàn trang; bảng quản trị cuộn trong vùng riêng. Xem screenshot trang chủ và quản trị.
- Trạng thái rỗng, hết hàng, 404, API tạm lỗi và thử lại; giỏ hỏng không làm ứng dụng crash.
- Đồng bộ giỏ giữa hai tab; đổi giá/tồn từ admin phản ánh ở giỏ sau khi tải lại; sản phẩm ngừng bán chặn checkout; xóa giỏ đồng bộ qua tab còn lại.
- Phiên bị hủy phía server: API 401 đưa về đăng nhập và cho phép đăng nhập lại bình thường.
- Admin riêng: truy cập thẳng `/admin/products` khi chưa đăng nhập chuyển đến `/admin/login`, không có header/footer/announcement của cửa hàng; đăng nhập quay về đúng trang yêu cầu, hiện/ẩn mật khẩu hoạt động, đăng xuất về admin login; `/admin/login` không có link đăng ký; `/register` mở trang đăng ký tài khoản khách hàng, gửi `role: admin` vẫn chỉ tạo tài khoản khách hàng.
- Đã xem ảnh trang chủ và đăng nhập admin trên desktop 1440×1000; trang chủ, bảng sản phẩm và đăng nhập admin trên mobile 390×844. Minh họa danh mục, bố cục chữ, màu sắc và vùng cuộn bảng hiển thị đúng.

Ảnh được tạo tại `frontend/test-results` bởi Playwright. Mỗi lần chạy test sẽ thay thế thư mục kết quả của lượt trước.

Các lỗi tìm thấy trong quá trình kiểm thử đã được sửa: điều hướng sai sau khi đặt hàng/xóa giỏ, bảng quản trị tràn màn hình mobile, xử lý phiên hết hạn. Các selector của bài E2E được giới hạn theo control/dialog/thông báo cụ thể để tránh nhầm với các trạng thái loading đồng thời.

Sau khi điều chỉnh độ rộng tối thiểu của bảng, bài E2E mobile được chạy lại riêng và đạt. Lockfile npm và pnpm được đồng bộ; cấu hình override giữ driver mysql2 đã vá cho cả `express-mysql-session`.

## Chạy lại

Xem phần **Kiểm thử** trong [README.md](README.md). Database server phải chạy; tài khoản kiểm thử cần quyền tạo/xóa database và tạo trigger trong database test.

Đợt 11/11 dùng MariaDB cục bộ cổng 3307: đặt `$env:DB_PORT='3307'` trước lệnh kiểm thử khi dùng instance này. Không thay đổi cấu hình database trong `backend/.env`.

Đợt sửa lỗi khởi động tiếp theo trong ngày 11/11 đã đồng bộ `backend/.env` sang cổng 3307: `db:start` khởi động thành công instance workspace; gọi lại không tạo instance trùng; `npm run dev` qua hook `predev` khởi động API tại cổng 3001. Kiểm tra `/api/health` trả `{"ok":true}` và bộ API integration vẫn đạt 15/15. Giữ database chạy sau kiểm tra để sử dụng ứng dụng.

```powershell
npm.cmd --prefix backend test
npm.cmd --prefix frontend test
npm.cmd --prefix frontend run test:e2e
```

Nếu database chạy ở cổng riêng, đặt biến môi trường trước khi chạy các lệnh trên:

```powershell
$env:DB_PORT = '3307'
```

Mật khẩu `DemoTest123!` và các email `@pcshop.test` chỉ dùng trong database E2E tạm thời. Seed ứng dụng không tạo tài khoản có mật khẩu cố định.
