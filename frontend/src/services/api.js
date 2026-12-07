export async function api(path, { body, ...options } = {}) {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      credentials: "include",
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Không kết nối được máy chủ. Vui lòng kiểm tra backend và thử lại.",
    );
  }
  let data;
  try {
    data = await response.json();
  } catch {
    if (response.ok)
      throw new Error(
        "Máy chủ không trả dữ liệu JSON hợp lệ. Vui lòng kiểm tra kết nối API.",
      );
    data = {};
  }
  if (!response.ok) {
    if (response.status === 401 && path !== "/auth/login") {
      window.dispatchEvent(new Event("pcshop:session-expired"));
    }
    const error = new Error(data.message || "Không thể thực hiện yêu cầu.");
    error.status = response.status;
    throw error;
  }
  if (
    (!options.method || options.method === "GET") &&
    /^\/(?:admin\/)?products(?:\?|\/|$)/.test(path)
  ) {
    const products = Array.isArray(data) ? data : [data];
    if (
      !products.every(
        (product) =>
          product &&
          Number.isSafeInteger(product.id) &&
          product.id > 0 &&
          Number.isSafeInteger(product.category_id) &&
          product.category_id > 0 &&
          typeof product.name === "string" &&
          product.name.trim() &&
          Number.isFinite(Number(product.price)) &&
          Number(product.price) > 0 &&
          Number.isSafeInteger(product.stock) &&
          product.stock >= 0,
      )
    ) {
      throw new Error(
        "API sản phẩm không đúng cấu trúc database của dự án. Vui lòng kiểm tra địa chỉ backend.",
      );
    }
  }
  return data;
}
