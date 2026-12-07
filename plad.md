# Cập nhật giao diện và quản trị — 11/11/2026

Kế hoạch đầy đủ và checklist được duy trì tại [plan.md](plan.md), Phase 7.

- Làm mới toàn bộ giao diện cửa hàng và quản trị; danh mục có minh họa riêng, bố cục responsive.
- Trang đăng nhập quản trị riêng `/admin/login`, không có header/footer client.
- Admin cố định: `quangvu37781@gmail.com`, mật khẩu `123123`; tự đồng bộ phía backend và lưu hash bcrypt.
- Tắt chức năng tạo tài khoản trên cả giao diện, API và CLI tạo admin tùy ý; giữ tài khoản khách hàng cũ.
- Cập nhật tài liệu sử dụng và các kiểm thử API/trình duyệt; kết quả tại [TESTING.md](TESTING.md).
- Sửa kết nối backend sang database workspace cổng 3307; thêm `db:start` và tự khởi động database local khi chạy backend dev (TASK-24 trong kế hoạch).
