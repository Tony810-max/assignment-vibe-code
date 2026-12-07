import { Router } from 'express';
import { pool, transaction } from '../db.js';
import { requireLogin } from '../middleware/auth.js';
import { HttpError, integer, text } from '../utils.js';

const router = Router();
router.use(requireLogin);

export async function attachItems(rows) {
  if (!rows.length) return rows;
  const [items] = await pool.execute(
    `SELECT * FROM order_items WHERE order_id IN (${rows.map(() => '?').join(',')}) ORDER BY id`,
    rows.map((row) => row.id),
  );
  return rows.map((row) => ({ ...row, items: items.filter((item) => item.order_id === row.id) }));
}

router.post('/', async (req, res) => {
  const receiverName = text(req.body.receiver_name, 'Tên người nhận', 100);
  const phone = text(req.body.phone, 'Số điện thoại', 20);
  if (!/^(?:0\d{9}|\+84\d{9})$/.test(phone))
    throw new HttpError(
      400,
      'Số điện thoại phải có 10 chữ số bắt đầu bằng 0 hoặc +84 và 9 chữ số.',
    );
  const address = text(req.body.address, 'Địa chỉ', 255, 10);
  if (!Array.isArray(req.body.items) || !req.body.items.length || req.body.items.length > 100)
    throw new HttpError(400, 'Giỏ hàng phải có từ 1 đến 100 dòng sản phẩm.');
  // Gộp mã trùng trước khi kiểm tra tồn kho. Khóa theo ID tăng dần để giảm deadlock.
  const quantities = new Map();
  for (const item of req.body.items) {
    if (!item || typeof item !== 'object')
      throw new HttpError(400, 'Sản phẩm trong giỏ không hợp lệ.');
    const id = integer(item.product_id, 'Mã sản phẩm');
    const quantity = integer(item.quantity, 'Số lượng', 1, 9999);
    quantities.set(id, integer((quantities.get(id) || 0) + quantity, 'Tổng số lượng', 1, 9999));
  }
  const id = await transaction(async (connection) => {
    const products = [];
    let total = 0;
    for (const [productId, quantity] of [...quantities].sort((a, b) => a[0] - b[0])) {
      const [[product]] = await connection.execute(
        'SELECT id, name, price, stock, is_active FROM products WHERE id = ? FOR UPDATE',
        [productId],
      );
      if (!product || !product.is_active)
        throw new HttpError(409, 'Một sản phẩm không còn được bán. Vui lòng cập nhật giỏ hàng.');
      if (product.stock < quantity)
        throw new HttpError(409, `${product.name} chỉ còn ${product.stock} sản phẩm.`);
      total += product.price * quantity;
      products.push({ ...product, quantity });
    }
    if (!Number.isSafeInteger(total) || total > 999999999999)
      throw new HttpError(400, 'Tổng giá trị đơn hàng vượt giới hạn.');
    const [order] = await connection.execute(
      'INSERT INTO orders (user_id, receiver_name, phone, address, total_amount) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, receiverName, phone, address, total],
    );
    for (const product of products) {
      await connection.execute('UPDATE products SET stock = stock - ? WHERE id = ?', [
        product.quantity,
        product.id,
      ]);
      await connection.execute(
        'INSERT INTO order_items (order_id, product_id, product_name, price, quantity) VALUES (?, ?, ?, ?, ?)',
        [order.insertId, product.id, product.name, product.price, product.quantity],
      );
    }
    return order.insertId;
  });
  res.status(201).json({ id, message: 'Đặt hàng COD thành công.' });
});

router.get('/my', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC', [
    req.user.id,
  ]);
  res.json(await attachItems(rows));
});
export default router;
