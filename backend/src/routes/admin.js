import { Router } from 'express';
import { pool, transaction } from '../db.js';
import { requireLogin, requireAdmin } from '../middleware/auth.js';
import { HttpError, integer, transitions } from '../utils.js';
import { listProducts } from './products.js';
import { attachItems } from './orders.js';

const statusLabels = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã hủy',
};

const router = Router();
router.use(requireLogin, requireAdmin);
router.get('/products', async (req, res) => res.json(await listProducts(req.query, true)));
router.get('/customers', async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT u.id, u.name, u.email, u.created_at,
       COUNT(o.id) AS total_orders,
       COALESCE(SUM(CASE WHEN o.status = 'delivered' THEN o.total_amount ELSE 0 END), 0) AS total_spent,
       MAX(o.created_at) AS last_order_at
     FROM users u LEFT JOIN orders o ON o.user_id = u.id
     WHERE u.role = 'customer'
     GROUP BY u.id, u.name, u.email, u.created_at ORDER BY u.id DESC`,
  );
  res.json(rows);
});
router.get('/orders', async (req, res) => {
  const status = req.query.status;
  if (status && !Object.hasOwn(transitions, status))
    throw new HttpError(400, 'Trạng thái không hợp lệ.');
  const [rows] = await pool.execute(
    `SELECT o.*, u.email FROM orders o JOIN users u ON u.id = o.user_id ${status ? 'WHERE o.status = ?' : ''} ORDER BY o.id DESC`,
    status ? [status] : [],
  );
  res.json(rows);
});
router.get('/orders/:id', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT o.*, u.email FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?',
    [integer(req.params.id, 'Mã đơn hàng')],
  );
  if (!rows.length) throw new HttpError(404, 'Không tìm thấy đơn hàng.');
  res.json((await attachItems(rows))[0]);
});
router.patch('/orders/:id/status', async (req, res) => {
  const id = integer(req.params.id, 'Mã đơn hàng');
  const status = req.body.status;
  if (typeof status !== 'string' || !Object.hasOwn(transitions, status))
    throw new HttpError(400, 'Trạng thái không hợp lệ.');
  await transaction(async (connection) => {
    // Khóa hàng đơn trước khi kiểm tra trạng thái: hủy đồng thời chỉ hoàn kho một lần.
    const [[order]] = await connection.execute(
      'SELECT status FROM orders WHERE id = ? FOR UPDATE',
      [id],
    );
    if (!order) throw new HttpError(404, 'Không tìm thấy đơn hàng.');
    if (order.status === status) return;
    if (!transitions[order.status].includes(status))
      throw new HttpError(
        409,
        `Không thể chuyển đơn hàng từ "${statusLabels[order.status]}" sang "${statusLabels[status]}".`,
      );
    if (status === 'cancelled') {
      const [items] = await connection.execute(
        'SELECT product_id, quantity FROM order_items WHERE order_id = ? ORDER BY product_id',
        [id],
      );
      for (const item of items) {
        if (item.product_id !== null)
          await connection.execute('UPDATE products SET stock = stock + ? WHERE id = ?', [
            item.quantity,
            item.product_id,
          ]);
      }
    }
    await connection.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
  });
  res.json({ message: 'Đã cập nhật trạng thái đơn hàng.' });
});
router.get('/dashboard', async (req, res) => {
  const [[summary]] = await pool.execute(
    "SELECT COUNT(*) AS total_orders, COALESCE(SUM(CASE WHEN status = 'delivered' THEN total_amount ELSE 0 END), 0) AS revenue FROM orders",
  );
  const [topProducts] = await pool.execute(
    "SELECT oi.product_id, MAX(oi.product_name) AS product_name, SUM(oi.quantity) AS quantity, SUM(oi.price * oi.quantity) AS revenue FROM order_items oi JOIN orders o ON o.id = oi.order_id WHERE o.status = 'delivered' GROUP BY oi.product_id ORDER BY quantity DESC, oi.product_id LIMIT 5",
  );
  res.json({ ...summary, top_products: topProducts });
});
export default router;
