import { test, expect } from "@playwright/test";

test("all seven template screens retain their layout, fonts and palette on mobile, tablet and desktop", async ({
  page,
}, testInfo) => {
  test.setTimeout(120000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  expect(
    (
      await page.request.post("/api/auth/login", {
        data: { email: "quangvu37781@gmail.com", password: "123123" },
      })
    ).status(),
  ).toBe(200);
  const paths = [
    "/",
    "/products",
    "/cart",
    "/my-orders",
    "/admin",
    "/admin/products",
    "/admin/categories",
    "/admin/orders",
  ];
  for (const width of [390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("main h1")).toHaveCount(1);
      await expect(page.getByLabel("Đang tải dữ liệu")).toHaveCount(0);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(async () => {
        const images = [...document.images].filter((image) =>
          image.getAttribute("src")?.startsWith("/"),
        );
        images.forEach((image) => {
          image.loading = "eager";
        });
        await Promise.all(
          images.map((image) => image.decode().catch(() => {})),
        );
      });
      const layout = await page.evaluate(() => ({
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        background: getComputedStyle(document.body).backgroundColor,
        font: getComputedStyle(document.body).fontFamily,
        iconsReady: document.fonts.check('24px "Material Symbols Outlined"'),
      }));
      expect(
        layout.documentWidth,
        `${path} at ${width}px overflows`,
      ).toBeLessThanOrEqual(layout.width);
      expect(layout.background).toBe("rgb(15, 19, 29)");
      expect(layout.font).toContain("Inter");
      expect(layout.iconsReady).toBe(true);
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter(
            (image) =>
              image.getAttribute("src")?.startsWith("/") &&
              image.complete &&
              !image.naturalWidth,
          )
          .map((image) => image.getAttribute("src")),
      );
      expect(broken).toEqual([]);
      if (path.startsWith("/admin")) {
        await expect(page.locator(".site-header, footer")).toHaveCount(0);
        await expect(page.locator(".admin-header")).toHaveCSS(
          "position",
          "fixed",
        );
        await expect(page.locator(".admin-content")).toHaveCSS(
          "padding-left",
          width >= 1024 ? "256px" : "0px",
        );
      } else {
        await expect(page.locator(".site-header")).toHaveCSS(
          "position",
          "fixed",
        );
        await expect(page.locator("main")).toHaveCSS("padding-top", "64px");
      }
      if (path === "/products") {
        await expect(page.locator("#productCatalogGrid")).toHaveCSS(
          "display",
          "grid",
        );
        await expect(page.locator("#viewGridBtn span")).toHaveCSS(
          "font-size",
          "18px",
        );
      }
      if (width === 390 || width === 1440) {
        await page.screenshot({
          path: testInfo.outputPath(
            `${path.replaceAll("/", "-") || "home"}-${width}.png`,
          ),
          fullPage: true,
        });
      }
    }
  }
  expect(errors).toEqual([]);
});

test("catalog pagination, list view, admin search and stock panel stay functional", async ({
  page,
}) => {
  await page.goto("/products");
  await expect(page.locator(".product-card")).toHaveCount(9);
  await page.getByRole("button", { name: "Trang tiếp", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Trang trước", exact: true }).click();
  await page.getByRole("button", { name: "Xem dạng danh sách" }).click();
  await expect(page.locator("#productCatalogGrid")).toHaveClass(/catalog-list/);
  expect(
    (
      await page.request.post("/api/auth/login", {
        data: { email: "quangvu37781@gmail.com", password: "123123" },
      })
    ).status(),
  ).toBe(200);
  await page.goto("/admin/products");
  await expect(page.locator("#productTableBody tr")).toHaveCount(10);
  await page.getByLabel("Tìm kiếm quản trị").fill("Kingston");
  await page.getByLabel("Tìm kiếm quản trị").press("Enter");
  await expect(page.getByLabel("Tìm kiếm sản phẩm quản trị")).toHaveValue(
    "Kingston",
  );
  await expect(page.locator("#productTableBody tr")).toHaveCount(2);
  await page.goto("/admin");
  await expect(
    page.getByText("TÌNH TRẠNG KHO BÃI", { exact: true }),
  ).toBeVisible();
});
