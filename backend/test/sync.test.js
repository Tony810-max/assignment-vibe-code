import test from 'node:test';
import assert from 'node:assert/strict';
import { databaseFixture } from './fixture.js';
import { syncProductData } from '../src/syncProductData.js';
import { productInput } from '../src/utils.js';

test('product backfill fills only missing metadata and is idempotent', async () => {
  const fixture = await databaseFixture();
  const db = fixture.connection;
  try {
    const [before] = await db.query('SELECT id, name, category_id, price, stock, is_active FROM products ORDER BY id');
    await db.query("UPDATE products SET image_url = NULL, description = NULL WHERE id = 1");
    await db.query("UPDATE products SET image_url = '', description = 'Mô tả đã tùy chỉnh' WHERE id = 2");
    await db.query("UPDATE products SET image_url = 'https://example.com/custom.jpg' WHERE id = 3");
    await db.beginTransaction();
    const first = await syncProductData(db);
    await db.commit();
    assert.equal(first.inspected, 10);
    assert.deepEqual(first.changes.map(p => p.id), [1, 2]);
    assert.deepEqual(first.unresolved, []);
    const [after] = await db.query('SELECT id, name, category_id, price, stock, is_active FROM products ORDER BY id');
    assert.deepEqual(after, before);
    const [[custom]] = await db.query('SELECT description FROM products WHERE id = 2');
    assert.equal(custom.description, 'Mô tả đã tùy chỉnh');
    const [[image]] = await db.query('SELECT image_url FROM products WHERE id = 3');
    assert.equal(image.image_url, 'https://example.com/custom.jpg');
    await db.beginTransaction();
    const second = await syncProductData(db);
    await db.commit();
    assert.deepEqual(second.changes, []);
  } finally { await fixture.cleanup(); }
});

test('image validation accepts owned template images and rejects arbitrary local paths', () => {
  const product = { category_id: 1, name: 'CPU', price: 1000, stock: 8, image_url: '/template-assets/a4a7ab721c10264b.jpg' };
  assert.equal(productInput(product)[4], product.image_url);
  for (const image_url of ['javascript:alert(1)', '/etc/passwd', '//evil.example/image.jpg', '/template-assets/../.env', '/template-assets/%2e%2e/.env']) {
    assert.throws(() => productInput({ ...product, image_url }));
  }
});
