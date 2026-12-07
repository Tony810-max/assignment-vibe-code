import mysql from 'mysql2/promise.js';
import dotenv from 'dotenv';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

// Luôn tạo database riêng. Không xóa bảng hay database do người dùng cấu hình.
export async function databaseFixture() {
  dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)), quiet: true });
  const name = `pc_shop_test_${randomUUID().replaceAll('-', '')}`;
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
    charset: 'utf8mb4',
    decimalNumbers: true,
  });
  await connection.query(
    `CREATE DATABASE \`${name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.changeUser({ database: name });
  try {
    await connection.query(
      await readFile(new URL('../../database/schema.sql', import.meta.url), 'utf8'),
    );
    await connection.query(
      await readFile(new URL('../../database/seed.sql', import.meta.url), 'utf8'),
    );
  } catch (error) {
    await connection.query(`DROP DATABASE \`${name}\``);
    await connection.end();
    throw error;
  }
  process.env.DB_NAME = name;
  process.env.SESSION_SECRET = 'automated-tests-only-session-secret-1234567890123456789';
  process.env.NODE_ENV = 'test';
  return {
    connection,
    name,
    async cleanup() {
      // name chỉ được sinh tại hàm này, không lấy từ env/request.
      if (!/^pc_shop_test_[a-f0-9]{32}$/.test(name))
        throw new Error('Tên database kiểm thử không hợp lệ.');
      await connection.query(`DROP DATABASE \`${name}\``);
      await connection.end();
    },
  };
}
