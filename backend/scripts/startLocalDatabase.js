import { spawn } from 'node:child_process';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise.js';
import { dbOptions } from '../src/config.js';

const { host, port, user, password } = dbOptions;
async function isReady() {
  let connection;
  try {
    connection = await mysql.createConnection({ host, port, user, password, connectTimeout: 1000 });
    await connection.execute('SELECT 1');
    return true;
  } catch (error) {
    if (!['ECONNREFUSED', 'ETIMEDOUT', 'ECONNRESET'].includes(error.code)) throw error;
    return false;
  } finally {
    if (connection) await connection.end();
  }
}

try {
  if (await isReady()) {
    console.log(`Database sẵn sàng tại ${host}:${port}.`);
  } else {
    // Chỉ tự khởi động instance riêng của workspace; không điều khiển dịch vụ khác.
    if (process.platform !== 'win32' || !['127.0.0.1', 'localhost'].includes(host) || port !== 3307)
      throw new Error(`Hãy khởi động MySQL tại ${host}:${port} theo cấu hình backend/.env.`);
    const executable = 'C:/xampp/mysql/bin/mysqld.exe';
    const configuration = fileURLToPath(new URL('../../.local/mysql-data/my.ini', import.meta.url));
    await access(executable);
    await access(configuration);
    const child = spawn(executable, [`--defaults-file=${configuration}`, '--standalone'], {
      detached: true,
      windowsHide: true,
      stdio: 'ignore',
    });
    let launchError;
    child.on('error', (error) => { launchError = error; });
    child.unref();
    let ready = false;
    for (let attempt = 0; attempt < 30; attempt++) {
      if (launchError) throw launchError;
      if (await isReady()) { ready = true; break; }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    if (!ready) throw new Error('Database chưa sẵn sàng. Kiểm tra log tại .local/mysql-data/*.err.');
    console.log(`Đã khởi động database cục bộ tại ${host}:${port}.`);
  }
} catch (error) {
  console.error(`Không khởi động được database: ${error.message}`);
  process.exitCode = 1;
}
