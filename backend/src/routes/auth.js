import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { pool } from '../db.js';
import { requireLogin } from '../middleware/auth.js';
import { config } from '../config.js';
import { HttpError, text } from '../utils.js';
import { ADMIN_EMAIL } from '../fixedAdmin.js';

const router = Router();

function credentials(body) {
  const email = text(body.email, 'Email', 150).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Email không hợp lệ.');
  if (
    typeof body.password !== 'string' ||
    body.password.length < 1 ||
    Buffer.byteLength(body.password, 'utf8') > 72
  ) {
    throw new HttpError(400, 'Vui lòng nhập mật khẩu, tối đa 72 byte.');
  }
  return { email, password: body.password };
}

async function signIn(req, userId) {
  await new Promise((resolve, reject) =>
    req.session.regenerate((error) => (error ? reject(error) : resolve())),
  );
  req.session.userId = userId;
  await new Promise((resolve, reject) =>
    req.session.save((error) => (error ? reject(error) : resolve())),
  );
}

router.post('/register', async (req, res) => {
  const name = text(req.body.name, 'Họ và tên', 100);
  const { email, password } = credentials(req.body);
  const [[existing]] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (existing)
    throw new HttpError(409, 'Email đã được đăng ký. Vui lòng dùng email khác hoặc đăng nhập.');
  const passwordHash = await bcrypt.hash(password, 12);
  // Role luôn là 'customer': không bao giờ nhận role từ request body.
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [name, email, passwordHash, 'customer'],
  );
  await signIn(req, result.insertId);
  const [[user]] = await pool.execute(
    'SELECT id, name, email, role FROM users WHERE id = ?',
    [result.insertId],
  );
  res.status(201).json(user);
});

router.post('/login', async (req, res) => {
  const { email, password } = credentials(req.body);
  const [users] = await pool.execute(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = ?',
    [email],
  );
  const user = users[0];
  if (!user || (user.role === 'admin' && user.email.toLowerCase() !== ADMIN_EMAIL) || !(await bcrypt.compare(password, user.password_hash)))
    throw new HttpError(401, 'Email hoặc mật khẩu không đúng.');
  await signIn(req, user.id);
  const { password_hash, ...publicUser } = user;
  res.json(publicUser);
});

router.get('/me', requireLogin, (req, res) => res.json(req.user));

router.post('/logout', requireLogin, async (req, res) => {
  await new Promise((resolve, reject) =>
    req.session.destroy((error) => (error ? reject(error) : resolve())),
  );
  res.clearCookie('pcshop.sid', { httpOnly: true, sameSite: 'lax', secure: config.production });
  res.json({ message: 'Đã đăng xuất.' });
});

export default router;
