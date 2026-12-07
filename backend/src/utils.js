export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function text(value, label, max, min = 1) {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) {
    throw new HttpError(400, `${label} phải có từ ${min} đến ${max} ký tự.`);
  }
  return value.trim();
}

export function integer(value, label, min = 1, max = 2147483647) {
  if ((typeof value !== 'number' && typeof value !== 'string') || String(value).trim() === '') {
    throw new HttpError(400, `${label} không hợp lệ.`);
  }
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < min || number > max) {
    throw new HttpError(400, `${label} phải là số nguyên từ ${min} đến ${max}.`);
  }
  return number;
}

export function productInput(body) {
  const categoryId = integer(body.category_id, 'Danh mục');
  const name = text(body.name, 'Tên sản phẩm', 200);
  const price = integer(body.price, 'Giá', 1, 999999999999);
  const stock = integer(body.stock, 'Tồn kho', 0);
  const imageUrl = body.image_url ? text(body.image_url, 'URL ảnh', 2000) : '';
  const localImage = /^\/template-assets\/[a-f0-9]{16}\.(?:jpg|png|webp)$/.test(imageUrl);
  if (imageUrl && !localImage) {
    try {
      const url = new URL(imageUrl);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error();
    } catch {
      throw new HttpError(400, 'Ảnh phải là URL http/https hoặc đường dẫn ảnh có sẵn trong hệ thống.');
    }
  }
  const description = body.description ? text(body.description, 'Mô tả', 10000, 0) : '';
  return [categoryId, name, price, stock, imageUrl, description];
}

export const transitions = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['shipping', 'cancelled'],
  shipping: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};
