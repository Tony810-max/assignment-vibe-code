import { pool } from '../src/db.js';
import { ensureFixedAdmin, ADMIN_EMAIL } from '../src/fixedAdmin.js';

try {
  await ensureFixedAdmin(pool);
  console.log(`Đã đồng bộ tài khoản quản trị: ${ADMIN_EMAIL}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
