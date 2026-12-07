import { createApp } from './app.js';
import { config } from './config.js';
import { pool } from './db.js';

try {
  await pool.execute('SELECT 1');
  const { app, store } = await createApp();
  const server = app.listen(config.port, () =>
    console.log(`PC Shop API: http://localhost:${config.port}`),
  );
  async function shutdown() {
    server.close(async () => {
      await store.close();
      await pool.end();
    });
    server.closeIdleConnections();
  }
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
} catch (error) {
  console.error(`Không khởi động được backend: ${error.message}`);
  await pool.end();
  process.exitCode = 1;
}
