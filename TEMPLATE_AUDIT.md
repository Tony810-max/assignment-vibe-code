# Rà soát chuyển đổi templates sang React

Cập nhật: **13/11/2026**. Nguồn đối chiếu: 7 file HTML và `templates/DESIGN.md`.

## Phạm vi đã chuyển

| Mẫu gốc | Route | Trang/component React |
| --- | --- | --- |
| `trang-chu-client.html` | `/` | `Home`, 6 component trong `components/home`, `CategoryCard`, `ProductCard` |
| `danh-sach-linh-kien-client.html` | `/products` | `Products`, `ProductCard`, `Pagination`, `CartToast` |
| `gio-hang-cod-client.html` | `/cart`, `/checkout` | `Cart`, `cart/CartItem`, `cart/CheckoutForm`, modal thành công |
| `don-hang-cua-toi-client.html` | `/my-orders` | `MyOrders`, `orders/OrderCard`, `orders/OrderItem`, `StatusFilters` |
| `dashboard-admin.html` | `/admin` | `Dashboard`, `admin/RevenueChart`, thẻ tình trạng kho |
| `quan-ly-danh-muc-san-pham-admin.html` | `/admin/products`, `/admin/categories` | `Products`, `ProductRow`, `ProductForm`, `CategoryManager`, `CategoryCard` |
| `admin-quan-ly-don-hang.html` | `/admin/orders` | `Orders`, `OrderRow`, `OrderPanel`, `StatusFilters` |

Client dùng `StoreLayout`/`Header`/`Footer`; admin dùng `AdminLayout` riêng và được bảo vệ theo quyền. Hai route danh mục/sản phẩm dùng màn quản lý kết hợp đúng mẫu. `Checkout` dùng cùng giao diện giỏ hàng COD và yêu cầu đăng nhập.

HTML đã thành JSX, liên kết nội bộ dùng React Router, thao tác dùng state/events và API hiện có. Không nhúng lại HTML bằng `dangerouslySetInnerHTML`, không chạy các script thao tác DOM của mẫu. Đã bỏ `theme.css`, `HardwareArt`, `Brand`, `Icon` của UI cũ.

## Lỗi phát hiện và đã sửa

- Vite chưa cố định thư mục root; Tailwind tìm config và quét class theo thư mục chạy lệnh. Đã đặt root/config tuyệt đối và `content.relative: true`. Xác nhận build từ thư mục gốc dự án thành công.
- Quy tắc icon ghi đè `text-[16px]`/`text-[18px]`. Đã đưa quy tắc nền vào CSS layer để utility kích thước của mẫu hoạt động đúng.
- Font/icon phụ thuộc Google Fonts, gây giãn bố cục khi chưa tải. Đã lưu đúng font Inter, JetBrains Mono, Material Symbols cục bộ kèm giấy phép.
- Breadcrumb, nội dung flex/grid và header có thể tràn mobile. Đã sửa cách co giãn, xuống dòng và kích thước logo, giữ cấu trúc desktop.
- Dashboard thiếu thẻ “Tình trạng kho bãi”, biểu đồ khác mẫu. Đã khôi phục thẻ và biểu đồ SVG vòng với lưới chú giải theo mẫu.
- Sửa tìm kiếm admin khi điều hướng trong cùng route; đồng bộ danh mục sau đổi tên; giới hạn trang khi số kết quả giảm; cập nhật trạng thái nút lưới/danh sách.
- Sửa nhãn truy cập ô mật khẩu và ẩn tên ligature icon khỏi trình đọc màn hình. Sửa pattern số điện thoại cho cả `0…` và `+84…`.
- Thay số thống kê giả còn sót bằng dữ liệu API. Font, ảnh hero và ảnh minh họa mẫu hiện được phục vụ cục bộ; không phụ thuộc Tailwind CDN.

## Màu sắc và dữ liệu

`frontend/src/design-tokens.css` là bảng màu chung; Tailwind đọc trực tiếp bảng này. Các token màu trùng phần khai báo đầu `DESIGN.md`, cũng là bảng màu các HTML sử dụng. Màu cảnh báo `#F59E0B` nằm trong phần Status của tài liệu. Test kiểm tra cả mã hex và RGB được viết trong UI, không cho dùng mã ngoài tài liệu.

Giá, tên, tồn kho, đơn hàng và thống kê lấy từ database nên khác dữ liệu minh họa trong HTML. Doanh thu/top 5 vẫn chỉ tính đơn đã giao; chú giải biểu đồ ghi rõ phạm vi top 5. Các đoạn quảng bá/benchmark tĩnh giữ nội dung của mẫu.

## Kiểm chứng

- Backend: **15/15** kiểm thử tích hợp đạt.
- Frontend: **4/4** unit/thiết kế đạt.
- Playwright: **8/8** bài đạt, bao gồm mua hàng COD, CRUD, cập nhật/hủy đơn, phiên đăng nhập, phân quyền, lỗi API và đồng bộ giỏ hàng.
- Kiểm tra đủ các màn mẫu ở **390, 768, 1280, 1440 px**: màu nền, font/icon, bố cục grid, header cố định, tách layout admin và không tràn ngang. Có screenshot desktop/mobile trong `frontend/test-results`.
- Build production thành công từ cả `frontend` và thư mục gốc.

## Giới hạn xác nhận

Đã kiểm tra cấu trúc, hiển thị và chức năng; chưa thực hiện phép so sánh pixel tự động toàn bộ website. Các trang đăng nhập, chi tiết sản phẩm và 404 không có HTML mẫu riêng, được áp dụng cùng hệ thiết kế.

Các mục Khách hàng/Cấu hình trên sidebar vẫn vô hiệu vì không có trang/API trong phạm vi dự án; các liên kết chính sách chưa có trang đích giống bản mẫu. URL logo gốc trả lỗi truy cập, nên dùng favicon cùng bảng màu làm ảnh thay thế. Các ảnh mẫu tải thành công được giữ nguyên byte trong `public/template-assets`.
