export const CART_KEY = "pcshop.cart";

export function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value
    .filter((item) => item && typeof item === "object")
    .map((item) => {
      const number = (value) =>
        typeof value === "number"
          ? value
          : typeof value === "string" && value.trim()
            ? Number(value)
            : NaN;
      const id = number(item.id ?? item.product_id);
      return {
        id,
        name: item.name === undefined ? `Sản phẩm #${id}` : item.name,
        price: item.price === undefined ? 0 : number(item.price),
        quantity: number(item.quantity ?? item.qty),
        image_url: item.image_url,
      };
    })
    .filter((item) => {
      if (
        !item ||
        !Number.isSafeInteger(item.id) ||
        item.id < 1 ||
        seen.has(item.id) ||
        typeof item.name !== "string" ||
        !item.name.trim() ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 9999
      )
        return false;
      seen.add(item.id);
      return true;
    })
    .map(({ id, name, price, image_url, quantity }) => ({
      id,
      name,
      price,
      image_url: typeof image_url === "string" ? image_url : "",
      quantity,
    }));
}

export function readCart() {
  try {
    return sanitizeCart(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
  } catch {
    return [];
  }
}

export function cartSummary(items) {
  return items.reduce(
    (summary, item) => ({
      count: summary.count + item.quantity,
      total: summary.total + item.price * item.quantity,
    }),
    { count: 0, total: 0 },
  );
}

export function addToCart(items, product, quantity) {
  if (
    !product ||
    !Number.isSafeInteger(Number(product.id)) ||
    Number(product.id) < 1 ||
    typeof product.name !== "string" ||
    !product.name.trim() ||
    !Number.isFinite(Number(product.price)) ||
    Number(product.price) <= 0 ||
    !Number.isSafeInteger(Number(product.stock)) ||
    Number(product.stock) < 0
  ) {
    throw new Error(
      "Dữ liệu sản phẩm từ API không hợp lệ. Vui lòng kiểm tra kết nối backend/database.",
    );
  }
  product = {
    ...product,
    id: Number(product.id),
    price: Number(product.price),
    stock: Number(product.stock),
  };
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 9999)
    throw new Error("Số lượng không hợp lệ.");
  const existing = items.find((item) => item.id === product.id);
  const totalQuantity = (existing?.quantity || 0) + quantity;
  if (totalQuantity > product.stock || totalQuantity > 9999)
    throw new Error(
      `Sản phẩm chỉ còn ${product.stock} chiếc; giỏ hiện có ${existing?.quantity || 0}.`,
    );
  if (existing)
    return items.map((item) =>
      item.id === product.id
        ? { ...item, price: Number(product.price), quantity: totalQuantity }
        : item,
    );
  return [
    ...items,
    {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url || "",
      quantity,
    },
  ];
}
