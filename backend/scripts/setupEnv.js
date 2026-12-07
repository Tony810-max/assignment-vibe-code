import { randomBytes } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

try {
  const template = await readFile(new URL('../.env.example', import.meta.url), 'utf8');
  const content = template.replace(
    'replace-this-with-a-random-secret-of-at-least-32-characters',
    randomBytes(48).toString('base64url'),
  );
  await writeFile(new URL('../.env', import.meta.url), content, { flag: 'wx' });
  console.log(
    'Đã tạo backend/.env với SESSION_SECRET ngẫu nhiên. Hãy kiểm tra các giá trị DB_* trước khi db:init.',
  );
} catch (error) {
  if (error.code === 'EEXIST') console.log('backend/.env đã tồn tại, giữ nguyên cấu hình.');
  else throw error;
}
