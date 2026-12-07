import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import bcrypt from 'bcryptjs';
import { databaseFixture } from './fixture.js';

let fixture, pool, store, server, origin, admin, customer;

function client(cookie = '') {
  return {
    get cookie() {
      return cookie;
    },
    async request(path, method = 'GET', body, headers = {}) {
      const response = await fetch(origin + '/api' + path, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(cookie ? { Cookie: cookie } : {}),
          ...headers,
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      if (response.headers.get('set-cookie'))
        cookie = response.headers.get('set-cookie').split(';')[0];
      return { status: response.status, data: await response.json(), headers: response.headers };
    },
  };
}
const shipping = {
  receiver_name: 'Khách kiểm thử',
  phone: '0901234567',
  address: '123 Đường Kiểm Thử, Hà Nội',
};
let serial = 0;
async function product({
  stock = 10,
  price = 100000,
  name = `Test product ${++serial}`,
  ...more
} = {}) {
  const result = await admin.request('/products', 'POST', {
    category_id: 1,
    name,
    price,
    stock,
    description: 'Test',
    image_url: '',
    ...more,
  });
  assert.equal(result.status, 201);
  return {
    id: result.data.id,
    name,
    stock,
    price,
    category_id: 1,
    image_url: '',
    description: 'Test',
    is_active: 1,
    ...more,
  };
}
async function order(items, extra = {}, who = customer) {
  return who.request('/orders', 'POST', { ...shipping, items, ...extra });
}
async function stock(id) {
  return (await pool.execute('SELECT stock FROM products WHERE id = ?', [id]))[0][0].stock;
}

before(async () => {
  fixture = await databaseFixture();
  ({ pool } = await import('../src/db.js'));
  const { createApp } = await import('../src/app.js');
  const application = await createApp();
  store = application.store;
  server = application.app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  admin = client();
  assert.equal((await admin.request('/auth/login', 'POST', {
    email: 'quangvu37781@gmail.com', password: '123123',
  })).status, 200);
  await pool.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [
    'Customer Test', 'customer@test.local', await bcrypt.hash('TestPass123!', 4), 'customer',
  ]);
  customer = client();
  assert.equal((await customer.request('/auth/login', 'POST', {
    email: 'customer@test.local', password: 'TestPass123!',
  })).status, 200);
});
after(async () => {
  if (server)
    await new Promise((resolve) => {
      server.close(resolve);
      server.closeAllConnections();
    });
  if (store) await store.close();
  if (pool) await pool.end();
  if (fixture) await fixture.cleanup();
});

test('customer registration creates customer-only accounts, auto signs in, and rejects duplicates', async () => {
  const who = client();
  const [[before]] = await pool.execute('SELECT COUNT(*) AS n FROM users');
  for (const body of [
    {},
    { name: 'New User', email: 'not-an-email', password: 'TestPass123!' },
    { name: 'New User', email: 'new@test.local', password: '' },
    { name: '', email: 'new@test.local', password: 'TestPass123!' },
  ]) {
    assert.equal((await who.request('/auth/register', 'POST', body)).status, 400);
  }
  const [[afterInvalid]] = await pool.execute('SELECT COUNT(*) AS n FROM users');
  assert.equal(afterInvalid.n, before.n);
  // Role gửi từ client bị bỏ qua: đăng ký luôn tạo tài khoản khách hàng.
  const created = await who.request('/auth/register', 'POST', {
    name: 'New User', email: 'new@test.local', password: 'TestPass123!', role: 'admin',
  });
  assert.equal(created.status, 201);
  assert.equal(created.data.role, 'customer');
  assert.equal(created.data.email, 'new@test.local');
  assert.equal(created.data.password_hash, undefined);
  assert.match(created.headers.get('set-cookie'), /HttpOnly/i);
  const [[user]] = await pool.execute('SELECT password_hash, role FROM users WHERE email = ?', ['new@test.local']);
  assert.equal(user.role, 'customer');
  assert.notEqual(user.password_hash, 'TestPass123!');
  assert.ok(await bcrypt.compare('TestPass123!', user.password_hash));
  // Tự đăng nhập sau khi tạo: cùng client đọc được hồ sơ của mình.
  assert.equal((await who.request('/auth/me')).data.email, 'new@test.local');
  // Tài khoản mới không có quyền admin.
  assert.equal((await who.request('/admin/dashboard')).status, 403);
  // Email trùng bị từ chối với đúng thông báo (không nhắc tới tên danh mục).
  const duplicate = await client().request('/auth/register', 'POST', {
    name: 'Duplicate', email: 'new@test.local', password: 'TestPass123!',
  });
  assert.equal(duplicate.status, 409);
  assert.match(duplicate.data.message, /Email đã được đăng ký/);
  const [[after]] = await pool.execute('SELECT COUNT(*) AS n FROM users');
  assert.equal(after.n, before.n + 1);
});

test('fixed admin password, hashing, session and logout', async () => {
  const who = client();
  const login = await who.request('/auth/login', 'POST', {
    email: 'QUANGVU37781@gmail.com', password: '123123',
  });
  assert.equal(login.status, 200);
  assert.equal(login.data.role, 'admin');
  assert.equal(login.data.password_hash, undefined);
  assert.match(login.headers.get('set-cookie'), /HttpOnly/i);
  assert.match(login.headers.get('set-cookie'), /SameSite=Lax/i);
  const [[user]] = await pool.execute('SELECT password_hash FROM users WHERE id = ?', [login.data.id]);
  assert.notEqual(user.password_hash, '123123');
  assert.ok(await bcrypt.compare('123123', user.password_hash));
  assert.equal((await who.request('/auth/me')).data.email, 'quangvu37781@gmail.com');
  assert.equal((await who.request('/auth/logout', 'POST', {})).status, 200);
  assert.equal((await who.request('/auth/me')).status, 401);
  assert.equal((await who.request('/auth/login', 'POST', {
    email: 'quangvu37781@gmail.com', password: 'wrong',
  })).status, 401);
});

test('authorization and origin protection cannot be bypassed', async () => {
  await pool.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [
    'Old Admin', 'old-admin@test.local', await bcrypt.hash('TestPass123!', 4), 'admin',
  ]);
  assert.equal((await client().request('/auth/login', 'POST', {
    email: 'old-admin@test.local', password: 'TestPass123!',
  })).status, 401);
  assert.equal((await client().request('/orders/my')).status, 401);
  assert.equal((await client().request('/orders', 'POST', {})).status, 401);
  for (const path of ['/admin/dashboard', '/admin/orders', '/admin/products'])
    assert.equal((await customer.request(path)).status, 403);
  assert.equal((await customer.request('/categories', 'POST', { name: 'Forbidden' })).status, 403);
  assert.equal((await customer.request('/products', 'POST', {})).status, 403);
  assert.equal(
    (
      await admin.request(
        '/categories',
        'POST',
        { name: 'CSRF' },
        { Origin: 'https://other.example' },
      )
    ).status,
    403,
  );
  const response = await fetch(origin + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: '{}',
  });
  assert.equal(response.status, 415);
});

test('sessions survive constructing a new app/store with the same database', async () => {
  const { createApp } = await import('../src/app.js');
  const app2 = await createApp();
  const server2 = app2.app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server2.once('listening', resolve));
  try {
    const response = await fetch(`http://127.0.0.1:${server2.address().port}/api/auth/me`, {
      headers: { Cookie: customer.cookie },
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).email, 'customer@test.local');
  } finally {
    await new Promise((resolve) => {
      server2.close(resolve);
      server2.closeAllConnections();
    });
    await app2.store.close();
  }
});

test('public search, category filter, sorting, SQL injection and invalid parameters', async () => {
  const rows = (await client().request('/products?categoryId=1&sort=price_asc')).data;
  assert.ok(rows.every((p) => p.category_id === 1));
  assert.deepEqual(
    rows.map((p) => p.price),
    rows.map((p) => p.price).toSorted((a, b) => a - b),
  );
  assert.ok(
    (await client().request('/products?search=Kingston')).data.every((p) =>
      p.name.includes('Kingston'),
    ),
  );
  assert.equal(
    (await client().request('/products?search=' + encodeURIComponent("' OR 1=1 --"))).data.length,
    0,
  );
  assert.equal((await client().request('/products?search=%25')).data.length, 0);
  for (const path of [
    '/products?sort=invalid',
    '/products?sort=__proto__',
    '/products?categoryId=1%20OR%201=1',
    '/products/abc',
    '/products?search=a&search=b',
  ])
    assert.equal((await client().request(path)).status, 400, path);
  assert.equal((await client().request('/products/999999')).status, 404);
});

test('category CRUD enforces uniqueness and foreign keys even for hidden products', async () => {
  const created = await admin.request('/categories', 'POST', { name: 'Category CRUD' });
  assert.equal(created.status, 201);
  const id = created.data.id;
  const duplicate = await admin.request('/categories', 'POST', { name: 'Category CRUD' });
  assert.equal(duplicate.status, 409);
  assert.match(duplicate.data.message, /Tên danh mục đã tồn tại/);
  assert.equal(
    (await admin.request(`/categories/${id}`, 'PUT', { name: 'Renamed category' })).status,
    200,
  );
  // Lưu lại cùng tên (không đổi dữ liệu) vẫn thành công, không báo 404.
  assert.equal(
    (await admin.request(`/categories/${id}`, 'PUT', { name: 'Renamed category' })).status,
    200,
  );
  assert.equal((await admin.request(`/categories/${id}`, 'DELETE', {})).status, 200);
  const p = await product();
  await admin.request(`/products/${p.id}`, 'DELETE', {});
  assert.equal((await admin.request('/categories/1', 'DELETE', {})).status, 409);
});

test('product CRUD validates inputs, soft deletes, and can restore products', async () => {
  const p = await product();
  assert.equal(
    (await admin.request(`/products/${p.id}`, 'PUT', { ...p, name: 'Updated', stock: 5 })).status,
    200,
  );
  assert.equal((await client().request(`/products/${p.id}`)).data.stock, 5);
  // Lưu lại đúng các giá trị hiện tại (không đổi dữ liệu) vẫn thành công.
  assert.equal(
    (await admin.request(`/products/${p.id}`, 'PUT', { ...p, name: 'Updated', stock: 5 })).status,
    200,
  );
  for (const body of [
    { ...p, price: -1 },
    { ...p, stock: 1.5 },
    { ...p, stock: null },
    { ...p, image_url: 'javascript:alert(1)' },
    { ...p, category_id: 999999 },
  ])
    assert.equal((await admin.request('/products', 'POST', body)).status, 400);
  assert.equal((await admin.request(`/products/${p.id}`, 'DELETE', {})).status, 200);
  // Ẩn lại một sản phẩm đã ẩn vẫn thành công, không báo 404.
  assert.equal((await admin.request(`/products/${p.id}`, 'DELETE', {})).status, 200);
  assert.equal((await client().request(`/products/${p.id}`)).status, 404);
  assert.ok(
    (await admin.request('/admin/products')).data.some(
      (item) => item.id === p.id && item.is_active === 0,
    ),
  );
  assert.equal((await admin.request(`/products/${p.id}`, 'PUT', p)).status, 200);
  assert.equal((await client().request(`/products/${p.id}`)).status, 200);
  const hidden = await product({ is_active: 0 });
  assert.equal((await client().request(`/products/${hidden.id}`)).status, 404);
});

test('checkout aggregates duplicate IDs, calculates DB price, and preserves order snapshots', async () => {
  const p = await product({ price: 345000, stock: 10 });
  const placed = await order(
    [
      { product_id: p.id, quantity: 1, price: 1 },
      { product_id: p.id, quantity: 2 },
    ],
    { total_amount: 1 },
  );
  assert.equal(placed.status, 201);
  assert.equal(await stock(p.id), 7);
  await admin.request(`/products/${p.id}`, 'PUT', {
    ...p,
    price: 999000,
    name: 'Changed after purchase',
    stock: 7,
  });
  await admin.request(`/products/${p.id}`, 'DELETE', {});
  const detail = (await admin.request(`/admin/orders/${placed.data.id}`)).data;
  assert.equal(detail.total_amount, 345000 * 3);
  assert.equal(detail.items.length, 1);
  assert.equal(detail.items[0].price, 345000);
  assert.equal(detail.items[0].product_name, p.name);
  assert.equal(detail.items[0].quantity, 3);
});

test('invalid, unavailable, insufficient-stock and partial-failure orders leave DB unchanged', async () => {
  const p = await product({ stock: 5 });
  const unavailable = await product({ is_active: 0 });
  const beforeCount = (await pool.execute('SELECT COUNT(*) AS n FROM orders'))[0][0].n;
  for (const items of [
    [],
    [{ product_id: p.id, quantity: 0 }],
    [{ product_id: p.id, quantity: 1.5 }],
    [
      { product_id: p.id, quantity: 3 },
      { product_id: p.id, quantity: 3 },
    ],
    [
      { product_id: p.id, quantity: 1 },
      { product_id: 999999, quantity: 1 },
    ],
    [{ product_id: unavailable.id, quantity: 1 }],
    [null],
  ]) {
    assert.ok([400, 409].includes((await order(items)).status));
    assert.equal(await stock(p.id), 5);
  }
  assert.equal((await order([{ product_id: p.id, quantity: 1 }], { phone: '123' })).status, 400);
  assert.equal((await pool.execute('SELECT COUNT(*) AS n FROM orders'))[0][0].n, beforeCount);
});

test('competing checkouts for last stock cannot oversell', async () => {
  const p = await product({ stock: 1 });
  const results = await Promise.all([
    order([{ product_id: p.id, quantity: 1 }]),
    order([{ product_id: p.id, quantity: 1 }]),
  ]);
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  assert.equal(await stock(p.id), 0);
});

test('concurrent and repeated cancellations restore stock exactly once, including hidden products', async () => {
  const p = await product({ stock: 5 });
  const placed = await order([{ product_id: p.id, quantity: 2 }]);
  await admin.request(`/products/${p.id}`, 'DELETE', {});
  const cancel = () =>
    admin.request(`/admin/orders/${placed.data.id}/status`, 'PATCH', { status: 'cancelled' });
  assert.ok((await Promise.all([cancel(), cancel(), cancel()])).every((r) => r.status === 200));
  assert.equal(await stock(p.id), 5);
  assert.equal((await cancel()).status, 200);
  assert.equal(await stock(p.id), 5);
  assert.equal(
    (
      await admin.request(`/admin/orders/${placed.data.id}/status`, 'PATCH', {
        status: 'confirmed',
      })
    ).status,
    409,
  );
});

test('cancellation from confirmed/shipping restores stock and rejects reopening', async () => {
  for (const statuses of [['confirmed'], ['confirmed', 'shipping']]) {
    const p = await product({ stock: 3 });
    const placed = await order([{ product_id: p.id, quantity: 2 }]);
    const path = `/admin/orders/${placed.data.id}/status`;
    for (const status of statuses)
      assert.equal((await admin.request(path, 'PATCH', { status })).status, 200);
    assert.equal((await admin.request(path, 'PATCH', { status: 'cancelled' })).status, 200);
    assert.equal(await stock(p.id), 3);
    assert.equal((await admin.request(path, 'PATCH', { status: 'shipping' })).status, 409);
  }
});

test('transaction rolls back stock and order rows after a database write failure', async () => {
  const first = await product({ stock: 5 });
  const second = await product({ stock: 5 });
  const [[before]] = await pool.execute('SELECT COUNT(*) AS n FROM orders');
  await pool.query(
    `CREATE TRIGGER test_order_failure BEFORE INSERT ON order_items FOR EACH ROW BEGIN IF NEW.product_id = ${second.id} THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Expected test failure'; END IF; END`,
  );
  const previous = console.error;
  try {
    console.error = () => {};
    const result = await order([
      { product_id: first.id, quantity: 2 },
      { product_id: second.id, quantity: 2 },
    ]);
    assert.equal(result.status, 500);
    assert.equal(await stock(first.id), 5);
    assert.equal(await stock(second.id), 5);
    assert.equal((await pool.execute('SELECT COUNT(*) AS n FROM orders'))[0][0].n, before.n);
  } finally {
    console.error = previous;
    await pool.query('DROP TRIGGER test_order_failure');
  }
});

test('dashboard ranks the top five by delivered quantities and excludes pending orders', async () => {
  const ids = [];
  for (let quantity = 1; quantity <= 6; quantity++) {
    const p = await product({ price: 10000, stock: 100 });
    ids.push(p.id);
    const placed = await order([{ product_id: p.id, quantity }]);
    const path = `/admin/orders/${placed.data.id}/status`;
    for (const status of ['confirmed', 'shipping', 'delivered'])
      assert.equal((await admin.request(path, 'PATCH', { status })).status, 200);
  }
  await order([{ product_id: ids[0], quantity: 50 }]);
  const dashboard = (await admin.request('/admin/dashboard')).data;
  assert.equal(dashboard.top_products.length, 5);
  assert.deepEqual(
    dashboard.top_products.map((p) => Number(p.quantity)),
    [6, 5, 4, 3, 2],
  );
  assert.ok(!dashboard.top_products.some((p) => p.product_id === ids[0]));
});

test('status transitions, delivered-only revenue/top five, order isolation, and filters', async () => {
  const beforeDashboard = (await admin.request('/admin/dashboard')).data;
  const p = await product({ price: 123000, stock: 20 });
  const placed = await order([{ product_id: p.id, quantity: 7 }]);
  const path = `/admin/orders/${placed.data.id}/status`;
  assert.equal((await admin.request(path, 'PATCH', { status: 'delivered' })).status, 409);
  assert.equal((await admin.request('/admin/dashboard')).data.revenue, beforeDashboard.revenue);
  for (const status of ['confirmed', 'shipping', 'delivered'])
    assert.equal((await admin.request(path, 'PATCH', { status })).status, 200);
  assert.equal((await admin.request(path, 'PATCH', { status: 'cancelled' })).status, 409);
  assert.equal(await stock(p.id), 13);
  const dashboard = (await admin.request('/admin/dashboard')).data;
  assert.equal(dashboard.revenue, Number(beforeDashboard.revenue) + 861000);
  assert.ok(
    dashboard.top_products.some((item) => item.product_id === p.id && Number(item.quantity) === 7),
  );
  assert.ok(
    (await admin.request('/admin/orders?status=delivered')).data.every(
      (item) => item.status === 'delivered',
    ),
  );
  assert.equal((await admin.request('/admin/orders?status=invalid')).status, 400);
  assert.equal((await customer.request(`/admin/orders/${placed.data.id}`)).status, 403);
  const outsider = client();
  await pool.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [
    'Other', 'other@test.local', await bcrypt.hash('TestPass123!', 4), 'customer',
  ]);
  await outsider.request('/auth/login', 'POST', { email: 'other@test.local', password: 'TestPass123!' });
  assert.deepEqual((await outsider.request('/orders/my')).data, []);
  assert.ok(
    (await customer.request('/orders/my')).data.some(
      (item) => item.id === placed.data.id && item.items.length,
    ),
  );
});

test('admin CLI syncs only the fixed account and db:init does not reseed nonempty database', async () => {
  async function run(script, input = '') {
    return new Promise((resolve, reject) => {
      const process = spawn(globalThis.process.execPath, [script], {
        cwd: new URL('..', import.meta.url),
        env: globalThis.process.env,
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      let output = '';
      process.stdout.on('data', (data) => {
        output += data;
      });
      process.stderr.on('data', (data) => {
        output += data;
      });
      process.on('error', reject);
      process.on('close', (code) => resolve({ code, output }));
      process.stdin.end(input);
    });
  }
  const [[before]] = await pool.execute('SELECT COUNT(*) AS n FROM users');
  const created = await run('scripts/createAdmin.js', 'CLI Admin\ncli@test.local\nTestPass123!\n');
  assert.equal(created.code, 0, created.output);
  const [[user]] = await pool.execute('SELECT role FROM users WHERE email = ?', ['quangvu37781@gmail.com']);
  assert.equal(user.role, 'admin');
  const [[after]] = await pool.execute('SELECT COUNT(*) AS n FROM users');
  assert.equal(after.n, before.n);
  assert.equal((await pool.execute('SELECT id FROM users WHERE email = ?', ['cli@test.local']))[0].length, 0);
  const counts = (await pool.execute('SELECT COUNT(*) AS n FROM products'))[0][0].n;
  const initialized = await run('scripts/initDatabase.js');
  assert.equal(initialized.code, 0, initialized.output);
  assert.equal((await pool.execute('SELECT COUNT(*) AS n FROM products'))[0][0].n, counts);
});
