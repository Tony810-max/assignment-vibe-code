import { Router } from 'express';
import { pool } from '../db.js';
import { requireLogin, requireAdmin } from '../middleware/auth.js';
import { HttpError, integer, text } from '../utils.js';

const router = Router();
router.get('/', async (req, res) => {
  const [rows] = await pool.execute('SELECT id, name FROM categories ORDER BY name');
  res.json(rows);
});
router.use(requireLogin, requireAdmin);
router.post('/', async (req, res) => {
  const name = text(req.body.name, 'Tên danh mục', 100);
  const [[existing]] = await pool.execute('SELECT id FROM categories WHERE name = ?', [name]);
  if (existing) throw new HttpError(409, 'Tên danh mục đã tồn tại.');
  const [result] = await pool.execute('INSERT INTO categories (name) VALUES (?)', [name]);
  res.status(201).json({ id: result.insertId, name });
});
router.put('/:id', async (req, res) => {
  const id = integer(req.params.id, 'Mã danh mục');
  const name = text(req.body.name, 'Tên danh mục', 100);
  const [[existing]] = await pool.execute('SELECT id FROM categories WHERE id = ?', [id]);
  if (!existing) throw new HttpError(404, 'Không tìm thấy danh mục.');
  const [[duplicate]] = await pool.execute(
    'SELECT id FROM categories WHERE name = ? AND id <> ?',
    [name, id],
  );
  if (duplicate) throw new HttpError(409, 'Tên danh mục đã tồn tại.');
  // Không dùng affectedRows để kết luận tồn tại: UPDATE không đổi dữ liệu
  // vẫn trả affectedRows = 0 dù danh mục có thật.
  await pool.execute('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
  res.json({ id, name });
});
router.delete('/:id', async (req, res) => {
  // Khóa ngoại chặn cả sản phẩm đã ẩn, đồng thời tránh race condition khi thêm sản phẩm.
  const [result] = await pool.execute('DELETE FROM categories WHERE id = ?', [
    integer(req.params.id, 'Mã danh mục'),
  ]);
  if (!result.affectedRows) throw new HttpError(404, 'Không tìm thấy danh mục.');
  res.json({ message: 'Đã xóa danh mục.' });
});
export default router;
