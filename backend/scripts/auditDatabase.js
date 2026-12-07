import mysql from 'mysql2/promise.js';
import { dbOptions } from '../src/config.js';
import { readFile } from 'node:fs/promises';

const connection = await mysql.createConnection(dbOptions);
try {
  const [[server]] = await connection.query('SELECT DATABASE() AS db, VERSION() AS version');
  const [columns] = await connection.execute(
    'SELECT TABLE_NAME AS table_name, COLUMN_NAME AS column_name, COLUMN_TYPE AS column_type, IS_NULLABLE AS nullable FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME, ORDINAL_POSITION',
    [dbOptions.database],
  );
  const schema = await readFile(new URL('../../database/schema.sql', import.meta.url), 'utf8');
  const missing = [];
  for (const [, table, definition] of schema.matchAll(/CREATE TABLE IF NOT EXISTS (\w+) \(([\s\S]*?)\) ENGINE/g)) {
    for (const [, column] of definition.matchAll(/^  (\w+) (?:INT|VARCHAR|TEXT|ENUM|DECIMAL|TINYINT|TIMESTAMP)/gm)) {
      if (!columns.some(item => item.table_name === table && item.column_name === column)) missing.push(`${table}.${column}`);
    }
  }
  const counts = {};
  for (const table of ['users', 'categories', 'products', 'orders', 'order_items', 'sessions']) {
    if (columns.some(column => column.table_name === table)) {
      const [[count]] = await connection.query(`SELECT COUNT(*) AS count FROM \`${table}\``);
      counts[table] = count.count;
    }
  }
  const [products] = await connection.query('SELECT p.id, p.name, c.name AS category_name, p.price, p.stock, p.is_active, p.image_url, p.description FROM products p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.id');
  console.log(JSON.stringify({ connection: { host: dbOptions.host, port: dbOptions.port, ...server }, missingColumns: missing, tables: counts, productData: { missingNames: products.filter(p => !p.name?.trim()).length, missingCategories: products.filter(p => !p.category_name).length, invalidPrices: products.filter(p => !(p.price > 0)).length, invalidStock: products.filter(p => p.stock < 0 || p.stock == null).length, emptyImages: products.filter(p => !p.image_url?.trim()).length, emptyDescriptions: products.filter(p => !p.description?.trim()).length }, products: products.map(p => ({ id: p.id, name: p.name, category: p.category_name, stock: p.stock, active: p.is_active, hasImage: !!p.image_url?.trim(), hasDescription: !!p.description?.trim() })) }, null, 2));
} finally {
  await connection.end();
}
