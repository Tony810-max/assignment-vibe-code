import { useCart } from "../context/CartContext";
import { useApi } from "./useApi";

export function useCartProducts() {
  const cart = useCart();
  const result = useApi("/products");
  const validResponse = Array.isArray(result.data);
  const error =
    result.error ||
    (!result.loading && !validResponse
      ? "Danh sách sản phẩm từ máy chủ không hợp lệ. Vui lòng thử lại."
      : "");
  const checked = !result.loading && !error && validResponse;
  const products = validResponse
    ? new Map(result.data.map((product) => [Number(product.id), product]))
    : new Map();
  const items = cart.items.map((item) => {
    const current = products.get(item.id);
    return {
      ...item,
      ...(current || {}),
      quantity: item.quantity,
      checking: !checked,
      unavailable: checked && !current,
      overStock: !!current && item.quantity > current.stock,
    };
  });
  return {
    ...result,
    error,
    ...cart,
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    invalid: items.some((item) => item.unavailable || item.overStock),
  };
}
