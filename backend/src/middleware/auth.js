import { pool } from '../db.js';
import { HttpError } from '../utils.js';
import { ADMIN_EMAIL } from '../fixedAdmin.js';

export async function requireLogin(req, res, next) {
  if (!req.session.userId) throw new HttpError(401, 'Vui lòng đăng nhập.');
  const [users] = await pool.execute('SELECT id, name, email, role FROM users WHERE id = ?', [
    req.session.userId,
  ]);
  if (!users.length) throw new HttpError(401, 'Phiên đăng nhập không còn hợp lệ.');
  req.user = users[0];
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin' || req.user.email.toLowerCase() !== ADMIN_EMAIL)
    throw new HttpError(403, 'Bạn không có quyền quản trị.');
  next();
}
