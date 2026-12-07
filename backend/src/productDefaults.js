// Existing, unmodified template images. These are category illustrations, not product photographs.
export const productImages = {
  CPU: '/template-assets/a4a7ab721c10264b.jpg',
  VGA: '/template-assets/ed8f4990ecbd4ad4.jpg',
  RAM: '/template-assets/3836b0c6fd9772e5.jpg',
  SSD: '/template-assets/939ed71a9e80d481.jpg',
  MAINBOARD: '/template-assets/a48ce4c7b3120dfe.jpg',
  PSU: '/template-assets/d1f90876bf61133c.jpg',
  CASE: '/template-assets/489ae25a476a1088.jpg',
};

export function productKind(product) {
  const name = (product.name || '').toUpperCase();
  if (/CPU|CORE I[3579]|RYZEN|VI XỬ LÝ/.test(name)) return 'CPU';
  if (/RTX|GTX|GEFORCE|RADEON|VGA|GPU/.test(name)) return 'VGA';
  if (/RAM|SODIMM|DDR[345]|VENGEANCE|FURY|DOMINATOR/.test(name)) return 'RAM';
  if (/SSD|NVME|SATA|Ổ CỨNG/.test(name)) return 'SSD';
  if (/MAINBOARD|PRIME [ABXZ]|TOMAHAWK|BO MẠCH/.test(name)) return 'MAINBOARD';
  if (/CASE|MATR[E]?XX|VỎ MÁY/.test(name)) return 'CASE';
  if (/PSU|MWE|NGUỒN|RM[0-9]|HX[0-9]/.test(name)) return 'PSU';
  const category = (product.category_name || '').toUpperCase();
  if (/CPU/.test(category)) return 'CPU';
  if (/VGA|GPU|ĐỒ HỌA/.test(category)) return 'VGA';
  if (/MAIN|BO MẠCH/.test(category)) return 'MAINBOARD';
  if (/RAM|BỘ NHỚ/.test(category)) return 'RAM';
  if (/SSD|HDD|Ổ CỨNG/.test(category)) return 'SSD';
  if (/NGUỒN|PSU/.test(category) && !/VỎ/.test(category)) return 'PSU';
  if (/VỎ|CASE/.test(category) && !/NGUỒN/.test(category)) return 'CASE';
  return null;
}

export function defaultProductData(product) {
  const name = product.name?.trim();
  return {
    image_url: productImages[productKind(product)] || null,
    description: name ? `${name}.${product.category_name ? ` Thuộc danh mục ${product.category_name}.` : ''} Kiểm tra thông số và khả năng tương thích với thiết bị trước khi đặt mua.` : null,
  };
}
