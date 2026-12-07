-- Chỉ import mẫu trên database mới. db:init chỉ seed khi toàn bộ bảng nghiệp vụ rỗng.
INSERT INTO categories (id, name) VALUES
(1, 'CPU'), (2, 'Mainboard'), (3, 'RAM'), (4, 'SSD'),
(5, 'Card đồ họa'), (6, 'Nguồn & Vỏ máy'), (7, 'Linh kiện Laptop');

INSERT INTO products (category_id, name, price, stock, image_url, description) VALUES
(1, 'Intel Core i5-12400F', 2690000, 20, '/template-assets/a4a7ab721c10264b.jpg', 'CPU Intel Core i5 thế hệ 12, 6 nhân 12 luồng, socket LGA1700. Không tích hợp đồ họa, cần card đồ họa rời.'),
(1, 'AMD Ryzen 5 5600', 2490000, 15, '/template-assets/a4a7ab721c10264b.jpg', 'CPU AMD Ryzen 5, 6 nhân 12 luồng, socket AM4. Phù hợp cấu hình học tập, làm việc và chơi game với card đồ họa rời.'),
(2, 'ASUS PRIME B660M-K D4', 2390000, 12, '/template-assets/a48ce4c7b3120dfe.jpg', 'Mainboard micro-ATX, socket LGA1700, hỗ trợ RAM DDR4. Kiểm tra danh sách CPU tương thích trước khi lắp.'),
(3, 'Kingston Fury Beast DDR4 16GB 3200MHz', 890000, 35, '/template-assets/3836b0c6fd9772e5.jpg', 'RAM desktop DDR4 dung lượng 16GB, bus 3200MHz. Kiểm tra chuẩn RAM và khe cắm trên mainboard.'),
(4, 'Samsung 980 NVMe M.2 1TB', 1790000, 25, '/template-assets/939ed71a9e80d481.jpg', 'SSD NVMe M.2 2280 dung lượng 1TB, giao tiếp PCIe 3.0. Dùng cho máy có khe M.2 NVMe tương thích.'),
(5, 'ASUS Dual GeForce RTX 4060 8GB', 7990000, 8, '/template-assets/ed8f4990ecbd4ad4.jpg', 'Card đồ họa GeForce RTX 4060, bộ nhớ 8GB GDDR6. Kiểm tra công suất nguồn và không gian vỏ máy trước khi lắp.'),
(6, 'Cooler Master MWE 650 Bronze V2', 1290000, 18, '/template-assets/d1f90876bf61133c.jpg', 'Bộ nguồn ATX 650W, chứng nhận 80 Plus Bronze. Chọn nguồn phù hợp với tổng công suất hệ thống.'),
(6, 'DeepCool MATREXX 40', 790000, 14, '/template-assets/489ae25a476a1088.jpg', 'Vỏ máy micro-ATX với mặt hông kính. Kiểm tra kích thước mainboard, card đồ họa và tản nhiệt.'),
(7, 'Crucial DDR4 SODIMM 8GB 3200MHz', 490000, 30, '/template-assets/3836b0c6fd9772e5.jpg', 'RAM laptop DDR4 SODIMM dung lượng 8GB, bus 3200MHz. Không dùng cho laptop chỉ hỗ trợ DDR5 hoặc RAM hàn.'),
(4, 'Kingston A400 SATA 480GB', 790000, 0, '/template-assets/939ed71a9e80d481.jpg', 'SSD SATA 2.5 inch 480GB cho laptop và desktop có cổng SATA. Sản phẩm mẫu hiện hết hàng.');
