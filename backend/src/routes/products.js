import { Router } from 'express';
import { pool } from '../db.js';
import { requireLogin, requireAdmin } from '../middleware/auth.js';
import { HttpError, integer, productInput, text } from '../utils.js';

const router = Router();
const select =
  'SELECT p.*, c.name AS category_name FROM products p JOIN categories c ON c.id = p.category_id';

export async function listProducts(query, includeInactive = false) {
  const where = includeInactive ? ['1 = 1'] : ['p.is_active = 1'];
  const params = [];
  if (query.search) {
    const search = text(query.search, 'Từ khóa', 200);
    where.push("p.name LIKE ? ESCAPE '!'");
    params.push(`%${search.replace(/[!%_]/g, '!$&')}%`);
  }
  if (query.categoryId) {
    where.push('p.category_id = ?');
    params.push(integer(query.categoryId, 'Danh mục'));
  }
  const sorts = {
    newest: 'p.created_at DESC, p.id DESC',
    price_asc: 'p.price ASC, p.id DESC',
    price_desc: 'p.price DESC, p.id DESC',
  };
  if (query.sort && !Object.hasOwn(sorts, query.sort))
    throw new HttpError(400, 'Thứ tự sắp xếp không hợp lệ.');
  // ORDER BY chỉ lấy từ whitelist, không nội suy dữ liệu người dùng vào SQL.
  const [rows] = await pool.execute(
    `${select} WHERE ${where.join(' AND ')} ORDER BY ${sorts[query.sort || 'newest']}`,
    params,
  );
  return rows;
}

router.get('/', async (req, res) => res.json(await listProducts(req.query)));
router.get('/:id', async (req, res) => {
  const [rows] = await pool.execute(`${select} WHERE p.id = ? AND p.is_active = 1`, [
    integer(req.params.id, 'Mã sản phẩm'),
  ]);
  if (!rows.length) throw new HttpError(404, 'Không tìm thấy sản phẩm hoặc sản phẩm đã ẩn.');
  res.json(rows[0]);
});
router.use(requireLogin, requireAdmin);
router.post('/', async (req, res) => {
  const values = productInput(req.body);
  if (![0, 1, undefined].includes(req.body.is_active))
    throw new HttpError(400, 'Trạng thái hiển thị không hợp lệ.');
  const [result] = await pool.execute(
    'INSERT INTO products (category_id, name, price, stock, image_url, description, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [...values, req.body.is_active ?? 1],
  );
  res.status(201).json({ id: result.insertId });
});
router.put('/:id', async (req, res) => {
  const values = productInput(req.body);
  if (![0, 1, undefined].includes(req.body.is_active))
    throw new HttpError(400, 'Trạng thái hiển thị không hợp lệ.');
  const id = integer(req.params.id, 'Mã sản phẩm');
  const [[existing]] = await pool.execute('SELECT id FROM products WHERE id = ?', [id]);
  if (!existing) throw new HttpError(404, 'Không tìm thấy sản phẩm.');
  // Không dùng affectedRows để kết luận tồn tại: UPDATE không đổi dữ liệu
  // vẫn trả affectedRows = 0 dù sản phẩm có thật.
  await pool.execute(
    'UPDATE products SET category_id = ?, name = ?, price = ?, stock = ?, image_url = ?, description = ?, is_active = ? WHERE id = ?',
    [...values, req.body.is_active ?? 1, id],
  );
  res.json({ message: 'Đã cập nhật sản phẩm.' });
});
router.delete('/:id', async (req, res) => {
  const id = integer(req.params.id, 'Mã sản phẩm');
  const [[existing]] = await pool.execute('SELECT id FROM products WHERE id = ?', [id]);
  if (!existing) throw new HttpError(404, 'Không tìm thấy sản phẩm.');
  await pool.execute('UPDATE products SET is_active = 0 WHERE id = ?', [id]);
  res.json({ message: 'Đã ẩn sản phẩm.' });
});
export default router;
