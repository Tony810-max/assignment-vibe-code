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
  const [result] = await pool.execute('INSERT INTO categories (name) VALUES (?)', [name]);
  res.status(201).json({ id: result.insertId, name });
});
router.put('/:id', async (req, res) => {
  const id = integer(req.params.id, 'Mã danh mục');
  const name = text(req.body.name, 'Tên danh mục', 100);
  const [result] = await pool.execute('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
  if (!result.affectedRows) throw new HttpError(404, 'Không tìm thấy danh mục.');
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
