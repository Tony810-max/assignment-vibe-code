import mysql from 'mysql2/promise.js';
import { readFile } from 'node:fs/promises';
import { dbOptions } from '../src/config.js';
import { ensureFixedAdmin } from '../src/fixedAdmin.js';

// Tên database là định danh nên được kiểm tra rồi escape; giá trị dữ liệu luôn dùng ?.
if (!/^[a-zA-Z0-9_]+$/.test(dbOptions.database))
  throw new Error('DB_NAME chỉ được chứa chữ, số và dấu gạch dưới.');
const connection = await mysql.createConnection({
  ...dbOptions,
  database: undefined,
  multipleStatements: true,
});
try {
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${dbOptions.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.changeUser({ database: dbOptions.database });
  await connection.query(
    await readFile(new URL('../../database/schema.sql', import.meta.url), 'utf8'),
  );
  const [[counts]] = await connection.query(
    'SELECT (SELECT COUNT(*) FROM users) + (SELECT COUNT(*) FROM categories) + (SELECT COUNT(*) FROM products) + (SELECT COUNT(*) FROM orders) AS count',
  );
  if (Number(counts.count) === 0) {
    await connection.beginTransaction();
    await connection.query(
      await readFile(new URL('../../database/seed.sql', import.meta.url), 'utf8'),
    );
    await connection.commit();
    console.log('Đã tạo bảng và thêm dữ liệu danh mục/sản phẩm mẫu.');
  } else {
    console.log(
      'Đã kiểm tra bảng. Database có dữ liệu, bỏ qua seed để giữ nguyên dữ liệu hiện tại.',
    );
  }
  await ensureFixedAdmin(connection);
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  await connection.end();
}
