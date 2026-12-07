import { test, expect } from "@playwright/test";

test("eight legacy units hydrate from the database and removing them clears the badge in every tab", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "pcshop.cart",
      JSON.stringify([{ product_id: "1", qty: "8" }]),
    ),
  );
  await page.getByRole("link", { name: "Giỏ hàng", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".cart-item")).toHaveCount(1);
  await expect(page.getByRole("spinbutton")).toHaveValue("8");
  await expect(page.locator(".cart-item")).toContainText(
    "Intel Core i5-12400F",
  );
  await expect(page.locator("#subtotal-val")).toContainText("21.520.000");
  await expect(page.locator(".empty-panel")).toHaveCount(0);
  const second = await context.newPage();
  try {
    await second.goto("/cart");
    await expect(
      second.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Xóa", exact: true }).click();
    for (const tab of [page, second]) {
      await expect(
        tab.getByRole("link", { name: "Giỏ hàng (0)", exact: true }),
      ).toBeVisible();
      await expect(tab.locator(".cart-item")).toHaveCount(0);
      await expect(tab.locator(".empty-panel")).toContainText(
        "Giỏ hàng đang trống",
      );
    }
    await page.reload();
    await expect(
      page.getByRole("link", { name: "Giỏ hàng (0)", exact: true }),
    ).toBeVisible();
  } finally {
    await second.close();
  }
});

test("external storage changes refresh on focus without leaving a stale quantity badge", async ({
  page,
}) => {
  await page.goto("/products/1");
  await page.getByLabel("Số lượng", { exact: true }).fill("8");
  await page
    .getByRole("button", { name: "Thêm vào giỏ hàng", exact: true })
    .click();
  await page.goto("/cart");
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
  ).toBeVisible();
  await page.evaluate(() => {
    localStorage.removeItem("pcshop.cart");
    window.dispatchEvent(new Event("focus"));
  });
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (0)", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".empty-panel")).toContainText(
    "Giỏ hàng đang trống",
  );
});

test("API outages and non-JSON responses preserve eight cart units and show a connection error", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "pcshop.cart",
      JSON.stringify([{ id: 1, quantity: 8, name: "CPU đã lưu", price: 1000 }]),
    ),
  );
  await page.route("**/api/products", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ message: "Database tạm gián đoạn" }),
    }),
  );
  await page.goto("/cart");
  await expect(page.getByRole("alert")).toContainText("Database tạm gián đoạn");
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".cart-item")).toHaveCount(1);
  await expect(page.locator(".empty-panel")).toHaveCount(0);
  await expect(page.locator(".cart-item")).not.toContainText("ngừng bán");
  await page.unroute("**/api/products");
  await page.route("**/api/products", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<html>SPA fallback</html>",
    }),
  );
  await page.getByRole("button", { name: "Thử lại" }).click();
  await expect(page.getByRole("alert")).toContainText("JSON hợp lệ");
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
  ).toBeVisible();
  await page.unroute("**/api/products");
  await page.getByRole("button", { name: "Thử lại" }).click();
  await expect(page.locator(".cart-item")).toContainText(
    "Intel Core i5-12400F",
  );
  await expect(page.locator("#subtotal-val")).toContainText("21.520.000");
  await page.route("**/api/products", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: "p01", name: "Sản phẩm từ API khác", price: 1000, stock: 10 },
      ]),
    }),
  );
  await page.reload();
  await expect(page.getByRole("alert")).toContainText(
    "không đúng cấu trúc database",
  );
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (8)", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".cart-item")).toHaveCount(1);
  await expect(page.locator(".empty-panel")).toHaveCount(0);
  expect(errors).toEqual([]);
});
