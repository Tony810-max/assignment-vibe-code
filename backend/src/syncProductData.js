import { defaultProductData } from './productDefaults.js';
import { access } from 'node:fs/promises';

// Run inside the caller's transaction. Never overwrite prices, stock, names or existing metadata.
export async function syncProductData(connection) {
  const [products] = await connection.query('SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.id FOR UPDATE');
  const changes = [];
  const unresolved = [];
  for (const product of products) {
    const defaults = defaultProductData(product);
    const fields = {};
    if (!product.image_url?.trim() && defaults.image_url) {
      await access(new URL(`../../frontend/public${defaults.image_url}`, import.meta.url));
      fields.image_url = defaults.image_url;
    }
    if (!product.description?.trim() && defaults.description) fields.description = defaults.description;
    const keys = Object.keys(fields);
    if (keys.length) {
      await connection.execute(`UPDATE products SET ${keys.map(key => `\`${key}\` = ?`).join(', ')} WHERE id = ?`, [...Object.values(fields), product.id]);
      changes.push({ id: product.id, fields: keys });
    }
    if ((!product.image_url?.trim() && !fields.image_url) || !product.name?.trim() || !product.category_name || !(product.price > 0) || product.stock == null || product.stock < 0) unresolved.push(product.id);
  }
  return { inspected: products.length, changes, unresolved };
}
