import mysql from 'mysql2/promise.js';
import { mkdir, writeFile } from 'node:fs/promises';
import { dbOptions } from '../src/config.js';
import { syncProductData } from '../src/syncProductData.js';

const connection = await mysql.createConnection(dbOptions);
try {
  await connection.beginTransaction();
  const [before] = await connection.query('SELECT id, image_url, description FROM products ORDER BY id FOR UPDATE');
  const result = await syncProductData(connection);
  if (result.changes.length) {
    const directory = new URL('../../.local/database-backups/', import.meta.url);
    await mkdir(directory, { recursive: true });
    const backup = new URL(`${dbOptions.database}-product-metadata-${Date.now()}.json`, directory);
    await writeFile(backup, JSON.stringify({ database: dbOptions.database, products: before }, null, 2));
  }
  await connection.commit();
  console.log(JSON.stringify({ database: dbOptions.database, ...result }, null, 2));
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  await connection.end();
}
