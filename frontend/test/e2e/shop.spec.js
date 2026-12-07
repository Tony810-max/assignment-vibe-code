import { test, expect } from "@playwright/test";

async function login(page, admin = false) {
  await page.goto(admin ? "/admin/login" : "/login");
  await page
    .getByLabel("Email", { exact: true })
    .fill(admin ? "quangvu37781@gmail.com" : "buyer@pcshop.test");
  await page
    .getByLabel("Mật khẩu", { exact: true })
    .fill(admin ? "123123" : "DemoTest123!");
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page.getByRole("button", { name: "Đăng xuất" })).toBeVisible();
}

test("existing customer login, search/filter/sort, cart persistence, COD checkout, login/logout and access control", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Linh Kiện Nổi Bật & Bán Chạy",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(4);
  await page.goto("/products");
  await page.getByLabel("Tìm kiếm", { exact: true }).fill("Kingston");
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByRole("button", { name: "Đặt lại" }).click();
  await page.getByRole("button", { name: "CPU", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Sắp xếp", exact: true })
    .selectOption("price_asc");
  await expect(page.locator(".product-card")).toHaveCount(2);
  await expect(page.locator(".product-card").first()).toContainText(
    "AMD Ryzen",
  );
  await page.locator(".product-card").first().getByRole("link").first().click();
  await page.getByLabel("Số lượng", { exact: true }).fill("2");
  await page.getByRole("button", { name: "Thêm vào giỏ hàng" }).click();
  await expect(page.getByRole("status")).toContainText("Đã thêm vào giỏ hàng");
  await page.getByRole("link", { name: "Xem giỏ hàng" }).click();
  await expect(page.locator(".cart-item")).toHaveCount(1);
  await page.getByRole("button", { name: /Tăng số lượng/ }).click();
  await expect(page.getByRole("spinbutton")).toHaveValue("3");
  await page.reload();
  await expect(page.getByRole("spinbutton")).toHaveValue("3");
  await page.getByRole("button", { name: /Giảm số lượng/ }).click();
  await expect(page.getByRole("spinbutton")).toHaveValue("2");
  await page.getByRole("link", { name: /Tiến hành đặt hàng/ }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(
    page.getByRole("link", { name: "Đăng ký", exact: true }),
  ).toHaveCount(1);
  await page.getByLabel("Email", { exact: true }).fill("buyer@pcshop.test");
  await page.getByLabel("Mật khẩu", { exact: true }).fill("DemoTest123!");
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await page.getByLabel("Tên người nhận", { exact: true }).fill("Khách E2E");
  await page.getByLabel("Số điện thoại", { exact: true }).fill("0901234567");
  await page
    .getByLabel("Địa chỉ giao hàng", { exact: true })
    .fill("123 Đường Kiểm Thử, Hà Nội");
  await page.getByRole("button", { name: "Xác nhận đặt hàng COD" }).click();
  await expect(page.getByRole("dialog")).toContainText("ĐẶT HÀNG THÀNH CÔNG");
  await page.getByRole("button", { name: "Theo Dõi Đơn Hàng" }).click();
  await expect(page).toHaveURL(/\/my-orders$/);
  await expect(
    page.getByRole("status").filter({ hasText: "Đặt hàng COD thành công" }),
  ).toBeVisible();
  await expect(page.locator(".order-detail")).toContainText("Chờ xác nhận");
  await expect(
    page.getByRole("link", { name: "Giỏ hàng (0)", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator(".order-detail")).toHaveCount(1);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("button", { name: "Đăng xuất" }).click();
  await page.goto("/my-orders");
  await expect(page).toHaveURL(/\/login$/);
  await login(page);
  await page.goto("/my-orders");
  await expect(page.locator(".order-detail")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("admin category/product CRUD, hidden-product category constraint, order details, cancellation and delivered dashboard", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("dialog", (dialog) => dialog.accept());
  await login(page, true);
  await page.goto("/admin/categories");
  await page
    .getByRole("button", { name: "Thêm danh mục", exact: true })
    .click();
  await page.getByLabel("Tên danh mục", { exact: true }).fill("Danh mục E2E");
  await page.getByRole("button", { name: "Lưu danh mục" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  let row = page
    .locator(".category-record")
    .filter({ hasText: "Danh mục E2E" });
  await row.getByRole("button", { name: "Sửa", exact: true }).click();
  await page
    .getByLabel("Tên danh mục", { exact: true })
    .fill("Danh mục E2E đã sửa");
  await page.getByRole("button", { name: "Lưu danh mục" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.goto("/admin/products");
  await page
    .getByRole("button", { name: "Thêm sản phẩm", exact: true })
    .click();
  await page.getByLabel("Tên sản phẩm", { exact: true }).fill("Linh kiện E2E");
  await page
    .getByRole("combobox", { name: "Danh mục", exact: true })
    .selectOption({ label: "Danh mục E2E đã sửa" });
  await page.getByLabel("Giá niêm yết (đ)", { exact: true }).fill("123000");
  await page.getByLabel("Tồn kho", { exact: true }).fill("7");
  await page
    .getByLabel("Mô tả", { exact: true })
    .fill("Sản phẩm kiểm thử giao diện");
  await page.getByRole("button", { name: "Lưu sản phẩm" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  row = page.getByRole("row").filter({ hasText: "Linh kiện E2E" });
  await row.getByRole("button", { name: "Sửa", exact: true }).click();
  await page.getByLabel("Giá niêm yết (đ)", { exact: true }).fill("125000");
  await page.getByRole("button", { name: "Lưu sản phẩm" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(row).toContainText("125.000");
  await row.getByRole("button", { name: "Ẩn", exact: true }).click();
  await expect(row).toContainText("Đã ẩn");
  await page.goto("/admin/categories");
  row = page
    .locator(".category-record")
    .filter({ hasText: "Danh mục E2E đã sửa" });
  await row.getByRole("button", { name: "Xóa", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("còn sản phẩm");
  // Một danh mục rỗng vẫn xóa được.
  await page
    .getByRole("button", { name: "Thêm danh mục", exact: true })
    .click();
  await page
    .getByLabel("Tên danh mục", { exact: true })
    .fill("Danh mục rỗng E2E");
  await page.getByRole("button", { name: "Lưu danh mục" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  const emptyRow = page
    .locator(".category-record")
    .filter({ hasText: "Danh mục rỗng E2E" });
  await emptyRow.getByRole("button", { name: "Xóa", exact: true }).click();
  await expect(emptyRow).toHaveCount(0);
  // Tạo fixture đơn hàng qua API thật, sau đó xử lý hoàn toàn bằng UI quản trị.
  const body = {
    receiver_name: "Đơn E2E giao thành công",
    phone: "0901234567",
    address: "123 Đường Kiểm Thử, Hà Nội",
    items: [{ product_id: 1, quantity: 1 }],
  };
  expect(
    (await page.request.post("/api/orders", { data: body })).status(),
  ).toBe(201);
  expect(
    (
      await page.request.post("/api/orders", {
        data: { ...body, receiver_name: "Đơn E2E sẽ hủy" },
      })
    ).status(),
  ).toBe(201);
  await page.goto("/admin/orders");
  await page
    .getByRole("row")
    .filter({ hasText: "Đơn E2E giao thành công" })
    .getByRole("button", { name: "Xem chi tiết" })
    .click();
  await expect(page.locator("#orderDetailPanel")).toContainText(
    "Intel Core i5",
  );
  for (const status of ["confirmed", "shipping", "delivered"]) {
    await page
      .getByRole("combobox", { name: "Trạng thái mới", exact: true })
      .selectOption(status);
    await page
      .getByRole("button", { name: "Cập nhật trạng thái", exact: true })
      .click();
    await expect(
      page
        .locator("#orderDetailPanel")
        .getByRole("status")
        .filter({ hasText: "Đã cập nhật trạng thái" }),
    ).toBeVisible();
    await expect(page.locator("#statusTransitionIndicator")).toContainText(
      { confirmed: "Đã xác nhận", shipping: "Đang giao", delivered: "Đã giao" }[
        status
      ],
    );
  }
  await expect(page.locator("#orderDetailPanel")).toContainText(
    "không thể đổi trạng thái",
  );
  await page
    .getByRole("row")
    .filter({ hasText: "Đơn E2E sẽ hủy" })
    .getByRole("button", { name: "Xem chi tiết" })
    .click();
  await page
    .getByRole("combobox", { name: "Trạng thái mới", exact: true })
    .selectOption("cancelled");
  await page
    .getByRole("button", { name: "Cập nhật trạng thái", exact: true })
    .click();
  await expect(page.locator("#statusTransitionIndicator")).toContainText(
    "Đã hủy",
  );
  await page
    .getByRole("group", { name: "Lọc trạng thái" })
    .getByRole("button", { name: /^Đã hủy/ })
    .click();
  await expect(
    page.getByRole("row").filter({ hasText: "Đơn E2E sẽ hủy" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row").filter({ hasText: "Đơn E2E giao thành công" }),
  ).toHaveCount(0);
  await page.goto("/admin");
  await expect(page.locator(".stat-highlight")).toContainText("2.690.000");
  await expect(
    page.getByRole("row").filter({ hasText: "Intel Core i5" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("mobile menu, responsive pages, empty/error/404 and corrupted cart", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".product-card")).toHaveCount(4);
  await page.getByRole("button", { name: "Mở menu" }).click();
  await page
    .getByRole("navigation", { name: "Điều hướng cửa hàng" })
    .getByRole("link", { name: "Sản phẩm", exact: true })
    .click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByRole("button", { name: "Mở menu" })).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(9);
  for (const path of [
    "/",
    "/products",
    "/products/1",
    "/cart",
    "/login",
    "/register",
  ]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  await page.goto("/products/10");
  await expect(page.getByRole("button", { name: "Hết hàng" })).toBeDisabled();
  await page.goto("/products?search=not-found-product");
  await expect(page.locator(".empty-panel")).toContainText(
    "Không tìm thấy sản phẩm",
  );
  await page.goto("/products/999999");
  await expect(page.getByRole("alert")).toContainText(
    "Không tìm thấy sản phẩm",
  );
  await page.goto("/this-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "Không tìm thấy trang" }),
  ).toBeVisible();
  await page.evaluate(() => localStorage.setItem("pcshop.cart", "{broken"));
  await page.goto("/cart");
  await expect(page.locator(".empty-panel")).toContainText(
    "Giỏ hàng đang trống",
  );
  await page.route("**/api/products*", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ message: "Máy chủ tạm gián đoạn" }),
    }),
  );
  await page.goto("/products");
  await expect(page.getByRole("alert")).toContainText("Máy chủ tạm gián đoạn");
  await page.unroute("**/api/products*");
  await page.getByRole("button", { name: "Thử lại" }).click();
  await expect(page.locator(".product-card")).toHaveCount(9);
  await page.goto("/");
  await expect(page.locator(".product-card")).toHaveCount(4);
  await page.screenshot({
    path: testInfo.outputPath("home-mobile.png"),
    fullPage: true,
  });
  await login(page, true);
  await page.goto("/admin/products");
  await expect(
    page.getByRole("heading", { name: "Quản lý Sản phẩm & Danh mục" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("admin-mobile.png"),
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("cart synchronizes tabs and blocks checkout after stock or availability changes", async ({
  page,
  request,
  context,
}) => {
  expect(
    (
      await request.post("/api/auth/login", {
        data: { email: "quangvu37781@gmail.com", password: "123123" },
      })
    ).status(),
  ).toBe(200);
  const product = {
    category_id: 1,
    name: "Cart edge-case E2E",
    price: 10000,
    stock: 2,
    image_url: "",
    description: "Cart test",
    is_active: 1,
  };
  const created = await request.post("/api/products", { data: product });
  expect(created.status()).toBe(201);
  const { id } = await created.json();
  let other;
  try {
    await page.goto(`/products/${id}`);
    await page.getByRole("button", { name: "Thêm vào giỏ hàng" }).click();
    await page.getByRole("link", { name: "Xem giỏ hàng" }).click();
    await page.getByRole("button", { name: /Tăng số lượng/ }).click();
    await expect(page.getByRole("spinbutton")).toHaveValue("2");
    await expect(
      page.getByRole("button", { name: /Tăng số lượng/ }),
    ).toBeDisabled();
    other = await context.newPage();
    await other.goto("/cart");
    await expect(other.getByRole("spinbutton")).toHaveValue("2");
    await page.getByRole("button", { name: /Giảm số lượng/ }).click();
    await expect(other.getByRole("spinbutton")).toHaveValue("1");
    expect(
      (
        await request.put(`/api/products/${id}`, {
          data: { ...product, price: 20000, stock: 0 },
        })
      ).status(),
    ).toBe(200);
    await other.reload();
    await expect(other.locator(".cart-item")).toContainText("20.000");
    await expect(other.locator(".cart-item")).toContainText(
      "hãy giảm số lượng",
    );
    await expect(
      other.getByRole("link", { name: "Tiến hành đặt hàng" }),
    ).toHaveCount(0);
    expect(
      (await request.delete(`/api/products/${id}`, { data: {} })).status(),
    ).toBe(200);
    await page.reload();
    await expect(page.locator(".cart-item")).toContainText("ngừng bán");
    await page.getByRole("button", { name: "Xóa", exact: true }).click();
    await expect(page.locator(".empty-panel")).toContainText(
      "Giỏ hàng đang trống",
    );
    await expect(other.locator(".empty-panel")).toContainText(
      "Giỏ hàng đang trống",
    );
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([
      "pcshop.cart",
    ]);
  } finally {
    await other?.close();
    await request.delete(`/api/products/${id}`, { data: {} });
  }
});

test("expired session returns to login and permits signing in again", async ({
  page,
}) => {
  await login(page, true);
  const loaded = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === "/api/admin/orders" &&
      response.request().method() === "GET" &&
      response.status() === 200,
  );
  await page.goto("/admin/orders");
  await loaded;
  await expect(
    page.getByRole("heading", { name: /Đơn hàng hệ thống/ }),
  ).toBeVisible();
  expect(
    (await page.request.post("/api/auth/logout", { data: {} })).status(),
  ).toBe(200);
  await page
    .getByRole("navigation", { name: "Điều hướng quản trị" })
    .getByRole("link", { name: "Tổng quan", exact: true })
    .click();
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page
    .getByLabel("Email", { exact: true })
    .fill("quangvu37781@gmail.com");
  await page.getByLabel("Mật khẩu", { exact: true }).fill("123123");
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(
    page.getByRole("heading", { name: "Bảng Điều Khiển Quản Trị" }),
  ).toBeVisible();
});

test("admin login is isolated and customer registration creates customer-only accounts", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.locator(".category-card").first()).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("home-desktop.png"),
    fullPage: true,
  });
  await page.goto("/admin/products");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(
    page.getByRole("heading", { name: "Đăng nhập quản trị" }),
  ).toBeVisible();
  await expect(
    page.locator(".site-header, .site-footer, .announcement"),
  ).toHaveCount(0);
  await page.screenshot({
    path: testInfo.outputPath("admin-login-desktop.png"),
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("admin-login-mobile.png"),
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(
    page.getByRole("link", { name: "Đăng ký", exact: true }),
  ).toHaveCount(0);
  // Đăng ký qua API vẫn chỉ tạo tài khoản khách hàng dù client gửi role admin.
  const registered = await page.request.post("/api/auth/register", {
    data: {
      email: "new-customer@pcshop.test",
      password: "DemoTest123!",
      name: "Khách mới",
      role: "admin",
    },
  });
  expect(registered.status()).toBe(201);
  expect((await registered.json()).role).toBe("customer");
  expect((await page.request.get("/api/admin/dashboard")).status()).toBe(
    403,
  );
  await page
    .getByLabel("Email", { exact: true })
    .fill("quangvu37781@gmail.com");
  await page.getByLabel("Mật khẩu", { exact: true }).fill("123123");
  await page.getByRole("button", { name: "Hiện mật khẩu" }).click();
  await expect(page.getByLabel("Mật khẩu", { exact: true })).toHaveAttribute(
    "type",
    "text",
  );
  await page.getByRole("button", { name: "Ẩn mật khẩu" }).click();
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/products$/);
  await expect(page.locator(".site-header, .site-footer")).toHaveCount(0);
  await page.getByRole("button", { name: "Đăng xuất", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.goto("/register");
  await expect(page).toHaveURL(/\/register$/);
  await expect(
    page.getByRole("heading", { name: "Đăng ký tài khoản", exact: true }),
  ).toBeVisible();
});
