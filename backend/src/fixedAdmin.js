import bcrypt from 'bcryptjs';

export const ADMIN_EMAIL = 'quangvu37781@gmail.com';
const ADMIN_PASSWORD = '123123';

// Chỉ đồng bộ tài khoản được chỉ định; giữ nguyên tài khoản khách hàng cũ.
export async function ensureFixedAdmin(database) {
  const [users] = await database.execute(
    'SELECT id, password_hash, role FROM users WHERE email = ?', [ADMIN_EMAIL],
  );
  const user = users[0];
  if (user && user.role === 'admin' && await bcrypt.compare(ADMIN_PASSWORD, user.password_hash))
    return user.id;
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await database.execute(
    `INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
    ['Quang Vũ', ADMIN_EMAIL, hash],
  );
}
