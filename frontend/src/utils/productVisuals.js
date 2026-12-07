export const categoryImages = {
  CPU: "/template-assets/a4a7ab721c10264b.jpg",
  VGA: "/template-assets/ed8f4990ecbd4ad4.jpg",
  RAM: "/template-assets/3836b0c6fd9772e5.jpg",
  SSD: "/template-assets/939ed71a9e80d481.jpg",
  MAINBOARD: "/template-assets/a48ce4c7b3120dfe.jpg",
  PSU: "/template-assets/d1f90876bf61133c.jpg",
  CASE: "/template-assets/489ae25a476a1088.jpg",
};
export function categoryCode(name = "") {
  const s = name.toUpperCase();
  if (/CPU|CORE I[3579]|RYZEN|VI XỬ LÝ/.test(s)) return "CPU";
  if (/RAM|SODIMM|DDR[345]|VENGEANCE|FURY|DOMINATOR/.test(s)) return "RAM";
  if (/CASE|MATR[E]?XX|VỎ MÁY/.test(s)) return "CASE";
  return /VGA|GPU|ĐỒ HỌA|RTX|GTX|GEFORCE|RADEON/.test(s)
    ? "VGA"
    : /MAIN|BO MẠCH|PRIME [ABXZ]|TOMAHAWK/.test(s)
      ? "MAINBOARD"
      : /NGUỒN|PSU|MWE|RM[0-9]|HX[0-9]/.test(s)
        ? "PSU"
        : /VỎ|CASE/.test(s)
          ? "CASE"
          : /TẢN|COOL/.test(s)
            ? "COOLING"
            : /SSD|HDD|Ổ CỨNG|NVME|SATA/.test(s)
              ? "SSD"
              : /RAM|BỘ NHỚ/.test(s)
                ? "RAM"
                : /LAPTOP/.test(s)
                  ? "LAPTOP"
                  : "OTHER";
}
export const categoryIcons = {
  CPU: "memory",
  VGA: "videogame_asset",
  RAM: "developer_board",
  SSD: "storage",
  MAINBOARD: "grid_4x4",
  PSU: "power",
  CASE: "computer",
  COOLING: "mode_fan",
  LAPTOP: "laptop",
  OTHER: "devices",
};
export function productSpecs(product) {
  const parts = (product.description || "")
    .split(/\n|\s*;\s*|\s*\/\s*/)
    .filter(Boolean);
  return parts.length
    ? parts.slice(0, 4)
    : [
        "Danh mục: " + (product.category_name || "Linh kiện"),
        "Mã SP: #" + product.id,
        "Tồn kho: " + product.stock,
        "Thanh toán: COD",
      ];
}
