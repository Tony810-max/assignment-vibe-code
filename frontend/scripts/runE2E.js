import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { build, preview } from 'vite';
import { databaseFixture } from '../../backend/test/fixture.js';
const bcrypt = createRequire(new URL('../../backend/package.json', import.meta.url))('bcryptjs');

let fixture, pool, store, backend, frontend;
try {
  process.env.FRONTEND_ORIGIN = 'http://127.0.0.1:5174';
  fixture = await databaseFixture();
  ({ pool } = await import('../../backend/src/db.js'));
  await pool.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [
    'Buyer E2E',
    'buyer@pcshop.test',
    await bcrypt.hash('DemoTest123!', 4),
    'customer',
  ]);
  const { createApp } = await import('../../backend/src/app.js');
  const app = await createApp();
  store = app.store;
  backend = app.app.listen(0, '127.0.0.1');
  await new Promise((resolve) => backend.once('listening', resolve));
  process.env.API_TARGET = `http://127.0.0.1:${backend.address().port}`;
  process.env.NODE_ENV = 'production';
  await build();
  process.env.NODE_ENV = 'test';
  frontend = await preview({
    preview: { host: '127.0.0.1', port: 5174, strictPort: true, open: false },
  });
  const code = await new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        fileURLToPath(new URL('../node_modules/@playwright/test/cli.js', import.meta.url)),
        'test',
        ...process.argv.slice(2),
      ],
      {
        cwd: fileURLToPath(new URL('..', import.meta.url)),
        env: { ...process.env, E2E_BASE_URL: 'http://127.0.0.1:5174' },
        stdio: 'inherit',
      },
    );
    child.on('error', reject);
    child.on('exit', resolve);
  });
  process.exitCode = code ?? 1;
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  if (frontend)
    await new Promise((resolve) => {
      frontend.httpServer.close(resolve);
      frontend.httpServer.closeAllConnections();
    });
  if (backend)
    await new Promise((resolve) => {
      backend.close(resolve);
      backend.closeAllConnections();
    });
  if (store) await store.close();
  if (pool) await pool.end();
  if (fixture) await fixture.cleanup();
}
