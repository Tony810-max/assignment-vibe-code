import express from 'express';
import cors from 'cors';
import session from 'express-session';
import MySQLStoreFactory from 'express-mysql-session';
import { config } from './config.js';
import { pool } from './db.js';
import { HttpError } from './utils.js';
import auth from './routes/auth.js';
import categories from './routes/categories.js';
import products from './routes/products.js';
import orders from './routes/orders.js';
import admin from './routes/admin.js';
import { ensureFixedAdmin } from './fixedAdmin.js';

export async function createApp() {
  if (
    !config.sessionSecret ||
    config.sessionSecret.length < 32 ||
    config.sessionSecret.startsWith('replace-this')
  ) {
    throw new Error('SESSION_SECRET phải là chuỗi ngẫu nhiên ít nhất 32 ký tự trong backend/.env.');
  }
  await ensureFixedAdmin(pool);
  const MySQLStore = MySQLStoreFactory(session);
  const store = new MySQLStore({ createDatabaseTable: true, endConnectionOnClose: false }, pool);
  await store.onReady();
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
  app.use(cors({ origin: config.origin, credentials: true }));
  app.use(express.json({ limit: '100kb' }));
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    // Chặn request ghi dữ liệu từ origin khác, kể cả trước khi đăng nhập.
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      if (req.get('Origin') && req.get('Origin') !== config.origin)
        throw new HttpError(403, 'Nguồn yêu cầu không được phép.');
      if (!req.is('application/json'))
        throw new HttpError(415, 'Yêu cầu phải dùng application/json.');
      if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body))
        throw new HttpError(400, 'Dữ liệu JSON không hợp lệ.');
    }
    next();
  });
  app.use(
    session({
      name: 'pcshop.sid',
      secret: config.sessionSecret,
      store,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: config.production,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      },
    }),
  );
  app.get('/api/health', async (req, res) => {
    await pool.execute('SELECT 1');
    res.json({ ok: true });
  });
  app.use('/api/auth', auth);
  app.use('/api/categories', categories);
  app.use('/api/products', products);
  app.use('/api/orders', orders);
  app.use('/api/admin', admin);
  app.use((req, res) => res.status(404).json({ message: 'Không tìm thấy API.' }));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.code === 'ER_DUP_ENTRY') {
      // Một thông báo chung cho cả email và tên danh mục sẽ nói sai đối tượng.
      // Xác định ràng buộc bị vi phạm từ tên key trong thông báo của MySQL.
      const key = error.sqlMessage || error.message || '';
      if (key.includes('users.email'))
        return res
          .status(409)
          .json({ message: 'Email đã được đăng ký. Vui lòng dùng email khác hoặc đăng nhập.' });
      if (key.includes('categories.name'))
        return res.status(409).json({ message: 'Tên danh mục đã tồn tại.' });
      return res.status(409).json({ message: 'Dữ liệu đã tồn tại.' });
    }
    if (error.code === 'ER_ROW_IS_REFERENCED_2')
      return res.status(409).json({ message: 'Danh mục còn sản phẩm liên kết, không thể xóa.' });
    if (error.code === 'ER_NO_REFERENCED_ROW_2')
      return res.status(400).json({ message: 'Danh mục đã chọn không tồn tại.' });
    if (error.code === 'ER_LOCK_DEADLOCK' || error.code === 'ER_LOCK_WAIT_TIMEOUT')
      return res.status(409).json({ message: 'Dữ liệu đang được cập nhật. Vui lòng thử lại.' });
    if (error.type === 'entity.parse.failed')
      return res.status(400).json({ message: 'JSON không hợp lệ.' });
    if (error.type === 'entity.too.large')
      return res.status(413).json({ message: 'Dữ liệu gửi lên quá lớn.' });
    if (!error.status || error.status >= 500) console.error(error);
    res
      .status(error.status || 500)
      .json({
        message:
          error.status && error.status < 500 ? error.message : 'Có lỗi máy chủ. Vui lòng thử lại.',
      });
  });
  return { app, store };
}
