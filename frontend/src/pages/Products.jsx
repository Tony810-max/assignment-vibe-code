import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { categoryCode, categoryIcons } from "../utils/productVisuals";
import ProductCard from "../components/ProductCard";
import Symbol from "../components/Symbol";
import Pagination from "../components/Pagination";
import CartToast from "../components/CartToast";
import { ApiFeedback } from "../components/Feedback";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const categories = useApi("/categories");
  const products = useApi("/products?" + params.toString());
  const [view, setView] = useState("grid");
  const [added, setAdded] = useState(null);
  const [stockFilter, setStockFilter] = useState(null);
  const [maxPrice, setMaxPrice] = useState(50);
  const [brand, setBrand] = useState("");
  const [page, setPage] = useState(1);
  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
    setPage(1);
  }
  function reset() {
    setParams({});
    setStockFilter(null);
    setMaxPrice(50);
    setBrand("");
    setPage(1);
  }
  const filtered = (products.data || []).filter(
    (p) =>
      (stockFilter === null ||
        (stockFilter === 0 ? p.stock > 0 : p.stock === 0)) &&
      (maxPrice === 50 || Number(p.price) <= maxPrice * 1000000) &&
      (!brand || p.name.toUpperCase().includes(brand)),
  );
  const activePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / 9)),
  );
  const pageProducts = filtered.slice((activePage - 1) * 9, activePage * 9);
  const categoryButton = (active) =>
    "inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-DEFAULT font-label-code-sm text-label-code-sm font-bold border transition-colors " +
    (active
      ? "bg-primary-container/10 border-primary-container text-primary"
      : "bg-surface-container border-outline-variant text-on-surface-variant hover:text-primary");
  return (
    <div className="flex flex-col w-full">
      <h1 className="sr-only">Tất cả sản phẩm</h1>
      <section className="w-full bg-surface-container-lowest px-gutter py-space-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-space-xs font-label-code-sm text-label-code-sm">
          <div className="flex items-center gap-space-sm text-on-surface-variant">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary-fixed"></span>
            </span>
            <span className="text-tertiary font-bold tracking-wider">
              {"HARDWARE_INDEX // LIVE"}
            </span>
            <span className="text-outline">{"|"}</span>
            <span className="text-on-surface">
              {"KHO VẬN: TRUNG TÂM PHÂN PHỐI SÀI GÒN & HÀ NỘI"}
            </span>
          </div>
          <div className="flex items-center gap-space-md text-outline">
            <div className="flex items-center gap-space-xs">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px] text-primary"
              >
                {"verified"}
              </span>
              <span className="text-on-surface-variant">
                {"100% CHÍNH HÃNG BẢO HÀNH 36T"}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-space-xs text-primary-fixed-dim">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"bolt"}
              </span>
              <span>{"GIAO SIÊU TỐC 2H NỘI THÀNH"}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full px-gutter py-space-lg max-w-7xl mx-auto">
        <div className="flex flex-col gap-space-md mb-space-lg">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-outline">
              <Link
                className="text-on-surface-variant hover:text-primary transition-colors"
                data-path="trang-chu"
                to="/"
              >
                {"TRANG CHỦ"}
              </Link>
              <span className="text-outline-variant">{"/"}</span>
              <span className="text-primary font-bold">
                {"LINH KIỆN PHẦN CỨNG"}
              </span>
              <span className="text-outline-variant">{"/"}</span>
              <span
                className="text-on-surface-variant"
                id="activeCategoryIndicator"
              >
                {categories.data?.find(
                  (c) => String(c.id) === params.get("categoryId"),
                )?.name || "TẤT CẢ DANH MỤC"}
              </span>
            </div>
            <div className="flex items-center gap-space-sm">
              <span className="font-label-code-sm text-label-code-sm px-space-sm py-space-xs rounded-DEFAULT bg-surface-container text-tertiary font-bold">
                {filtered.length + " SẢN PHẨM KHẢ DỤNG"}
              </span>
            </div>
          </div>
          <div className="bg-surface-container p-space-md rounded-DEFAULT shadow-md flex flex-col lg:flex-row gap-space-md items-stretch lg:items-center justify-between">
            <div className="relative flex-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-primary text-[20px] pointer-events-none"
              >
                {"search"}
              </span>
              <input
                className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md pl-10 pr-space-md py-space-sm rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container transition-all placeholder:text-outline"
                id="searchInput"
                placeholder="Tìm theo tên linh kiện, chipset, socket, dung lượng (VD: 14700K, RTX 4080, 2TB)..."
                type="text"
                aria-label="Tìm kiếm"
                value={params.get("search") || ""}
                onChange={(event) => change("search", event.target.value)}
              />
              <button
                className="absolute right-space-sm top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                id="clearSearchBtn"
                aria-label="Xóa tìm kiếm"
                onClick={() => change("search", "")}
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px]"
                >
                  {"close"}
                </span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm">
              <div className="relative flex items-center min-w-[200px]">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined absolute left-space-xs text-outline text-[18px] pointer-events-none"
                >
                  {"swap_vert"}
                </span>
                <select
                  className="w-full bg-surface-container-lowest text-on-surface font-label-code-sm text-label-code-sm pl-8 pr-space-md py-space-sm rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container cursor-pointer transition-all"
                  id="sortSelect"
                  aria-label="Sắp xếp"
                  value={params.get("sort") || "newest"}
                  onChange={(event) => change("sort", event.target.value)}
                >
                  <option value="newest">Mới nhất</option>
                  <option value="price_asc">Giá thấp đến cao</option>
                  <option value="price_desc">Giá cao đến thấp</option>
                </select>
              </div>
              <div className="flex items-center bg-surface-container-lowest p-space-xs rounded-DEFAULT">
                <button
                  className={`p-1 rounded-DEFAULT flex items-center justify-center transition-colors ${view === "grid" ? "bg-primary-container text-on-primary-container" : "text-outline hover:text-on-surface"}`}
                  id="viewGridBtn"
                  title="Lưới"
                  onClick={() => setView("grid")}
                  aria-label="Xem dạng lưới"
                  aria-pressed={view === "grid"}
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"grid_view"}
                  </span>
                </button>
                <button
                  className={`p-1 rounded-DEFAULT flex items-center justify-center transition-colors ${view === "list" ? "bg-primary-container text-on-primary-container" : "text-outline hover:text-on-surface"}`}
                  id="viewListBtn"
                  title="Danh sách"
                  onClick={() => setView("list")}
                  aria-label="Xem dạng danh sách"
                  aria-pressed={view === "list"}
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"view_list"}
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs no-scrollbar">
            <button
              className={categoryButton(!params.get("categoryId"))}
              onClick={() => change("categoryId", "")}
            >
              <Symbol name="category" className="text-[16px]" />
              TẤT CẢ
            </button>
            {categories.data?.map((c) => (
              <button
                key={c.id}
                className={categoryButton(
                  params.get("categoryId") === String(c.id),
                )}
                onClick={() => change("categoryId", String(c.id))}
              >
                <Symbol
                  name={categoryIcons[categoryCode(c.name)]}
                  className="text-[16px]"
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <aside className="catalog-sidebar lg:col-span-3 flex flex-col gap-space-md">
            <div className="bg-surface-container p-space-md rounded-DEFAULT shadow-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-space-xs">
                <span className="font-label-code-sm text-label-code-sm text-primary font-bold uppercase tracking-wider">
                  {"TRẠNG THÁI KHO"}
                </span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px] text-outline"
                >
                  {"tune"}
                </span>
              </div>
              <div className="space-y-space-xs font-body-sm text-body-sm text-on-surface">
                <label className="flex items-center gap-space-sm cursor-pointer hover:text-primary transition-colors py-1">
                  <input
                    className="rounded-DEFAULT bg-surface-container-lowest text-primary-container focus:ring-0"
                    type="checkbox"
                    checked={stockFilter === 0}
                    onChange={() => {
                      setStockFilter(stockFilter === 0 ? null : 0);
                      setPage(1);
                    }}
                  />
                  <span>{"Còn hàng sẵn (Ready to Ship)"}</span>
                </label>
                <label className="flex items-center gap-space-sm cursor-pointer hover:text-primary transition-colors py-1">
                  <input
                    className="rounded-DEFAULT bg-surface-container-lowest text-primary-container focus:ring-0"
                    type="checkbox"
                    checked={stockFilter === 1}
                    onChange={() => {
                      setStockFilter(stockFilter === 1 ? null : 1);
                      setPage(1);
                    }}
                  />
                  <span>{"Sắp về kho (In Transit)"}</span>
                </label>
                <label className="flex items-center gap-space-sm cursor-pointer hover:text-primary transition-colors py-1">
                  <input
                    className="rounded-DEFAULT bg-surface-container-lowest text-primary-container focus:ring-0"
                    type="checkbox"
                    checked={stockFilter === 2}
                    onChange={() => {
                      setStockFilter(stockFilter === 2 ? null : 2);
                      setPage(1);
                    }}
                  />
                  <span>{"Hàng siêu phẩm / Đặt trước"}</span>
                </label>
              </div>
            </div>
            <div className="bg-surface-container p-space-md rounded-DEFAULT shadow-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-space-xs">
                <span className="font-label-code-sm text-label-code-sm text-primary font-bold uppercase tracking-wider">
                  {"KHOẢNG GIÁ (VNĐ)"}
                </span>
                <span
                  className="font-label-code-sm text-label-code-sm text-on-surface-variant"
                  id="priceDisplay"
                >
                  {maxPrice === 50 ? "0 - 50M+" : "0 - " + maxPrice + "M"}
                </span>
              </div>
              <input
                className="w-full accent-primary-container cursor-pointer"
                id="priceRangeInput"
                max="50"
                min="1"
                type="range"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Giá tối đa"
              />
              <div className="grid grid-cols-2 gap-space-xs pt-space-xs">
                <div className="bg-surface-container-lowest px-space-xs py-1 rounded-DEFAULT text-center font-label-code-sm text-label-code-sm text-outline">
                  {" MIN: 500.000₫ "}
                </div>
                <div className="bg-surface-container-lowest px-space-xs py-1 rounded-DEFAULT text-center font-label-code-sm text-label-code-sm text-primary">
                  {" MAX: 50.000.000₫+ "}
                </div>
              </div>
            </div>
            <div className="bg-surface-container p-space-md rounded-DEFAULT shadow-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-space-xs">
                <span className="font-label-code-sm text-label-code-sm text-primary font-bold uppercase tracking-wider">
                  {"THƯƠNG HIỆU"}
                </span>
                <span className="font-label-code-sm text-label-code-sm text-outline">
                  {"6 CHỌN"}
                </span>
              </div>
              <div className="flex flex-wrap gap-space-xs">
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "INTEL" ? "" : "INTEL");
                    setPage(1);
                  }}
                  aria-pressed={brand === "INTEL"}
                >
                  {"INTEL"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "AMD" ? "" : "AMD");
                    setPage(1);
                  }}
                  aria-pressed={brand === "AMD"}
                >
                  {"AMD"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "ASUS ROG" ? "" : "ASUS ROG");
                    setPage(1);
                  }}
                  aria-pressed={brand === "ASUS ROG"}
                >
                  {"ASUS ROG"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "MSI" ? "" : "MSI");
                    setPage(1);
                  }}
                  aria-pressed={brand === "MSI"}
                >
                  {"MSI"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "CORSAIR" ? "" : "CORSAIR");
                    setPage(1);
                  }}
                  aria-pressed={brand === "CORSAIR"}
                >
                  {"CORSAIR"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-primary font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "SAMSUNG" ? "" : "SAMSUNG");
                    setPage(1);
                  }}
                  aria-pressed={brand === "SAMSUNG"}
                >
                  {"SAMSUNG"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-on-surface-variant font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "GIGABYTE" ? "" : "GIGABYTE");
                    setPage(1);
                  }}
                  aria-pressed={brand === "GIGABYTE"}
                >
                  {"GIGABYTE"}
                </button>
                <button
                  className="px-space-xs py-1 rounded-DEFAULT bg-surface-container-high text-on-surface-variant font-label-code-sm text-label-code-sm cursor-pointer hover:bg-surface-bright"
                  onClick={() => {
                    setBrand(brand === "LIAN LI" ? "" : "LIAN LI");
                    setPage(1);
                  }}
                  aria-pressed={brand === "LIAN LI"}
                >
                  {"LIAN LI"}
                </button>
              </div>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-DEFAULT space-y-space-xs">
              <div className="flex items-center gap-space-xs text-primary font-label-code-sm text-label-code-sm font-bold">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px]"
                >
                  {"terminal"}
                </span>
                <span>{"SPEC_COMPATIBILITY"}</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  " Tất cả linh kiện tự động kiểm tra tính tương thích socket LGA1700, AM5 và chuẩn nguồn PCIe Gen 5 12VHPWR. "
                }
              </p>
              <div className="pt-space-xs flex items-center justify-between text-label-code-sm font-label-code-sm text-tertiary">
                <span>{"SOCKET AUDIT: OK"}</span>
                <span>{"TDP RATING: PASS"}</span>
              </div>
            </div>
          </aside>
          <section className="lg:col-span-9 flex flex-col gap-space-lg">
            <div className="flex items-center justify-between bg-surface-container-low px-space-md py-space-xs rounded-DEFAULT">
              <div className="flex items-center gap-space-sm font-label-code-sm text-label-code-sm">
                <span className="text-on-surface-variant">
                  {filtered.length + " SẢN PHẨM KHẢ DỤNG"}
                </span>
                <span className="text-primary font-bold">
                  {"TRANG 1 TRÊN 6"}
                </span>
                <span className="text-outline">{"|"}</span>
                <span className="text-tertiary">
                  {"TẤT CẢ SẢN PHẨM HOẠT ĐỘNG TỐT"}
                </span>
              </div>
              <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-outline">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[14px] text-tertiary"
                >
                  {"sync"}
                </span>
                <span>{"ĐỒNG BỘ: VỪA XONG"}</span>
              </div>
            </div>
            <div
              id="productCatalogGrid"
              className={
                view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-space-md"
                  : "grid grid-cols-1 gap-space-md catalog-list"
              }
            >
              {pageProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdded={setAdded}
                />
              ))}
            </div>
            <ApiFeedback
              result={products}
              empty={!filtered.length ? "Không tìm thấy sản phẩm phù hợp." : ""}
            />
            <button
              type="button"
              className="text-primary font-label-code-sm"
              onClick={reset}
            >
              Đặt lại
            </button>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md bg-surface-container p-space-md rounded-DEFAULT shadow-md mt-space-sm">
              <div className="font-label-code-sm text-label-code-sm text-on-surface-variant">
                {" HIỂN THỊ "}
                <span className="text-primary font-bold">{"1 - 9"}</span>
                {" TRONG TỔNG SỐ "}
                <span className="text-primary font-bold">
                  {pageProducts.length}
                </span>
                {" SẢN PHẨM TRANG NÀY "}
              </div>
              <nav
                aria-label="Pagination"
                className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm"
              >
                <Pagination
                  page={activePage}
                  total={filtered.length}
                  pageSize={9}
                  onChange={setPage}
                />
              </nav>
            </div>
            <div className="bg-surface-container-low p-space-lg rounded-DEFAULT flex flex-col md:flex-row items-center justify-between gap-space-md shadow-md">
              <div className="space-y-space-xs max-w-xl">
                <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-primary font-bold">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"build_circle"}
                  </span>
                  {" HỖ TRỢ BUILD CẤU HÌNH & TEST HIỆU NĂNG TẬN NƠI "}
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {
                    " Tất cả các sản phẩm mua theo dàn PC đều được miễn phí công lắp ráp, tra kem tản nhiệt cao cấp Arctic MX-4, và stress test hệ thống 24h liên tục trước khi bàn giao. "
                  }
                </p>
              </div>
              <div className="flex items-center gap-space-sm shrink-0">
                <Link
                  className="px-space-md py-space-sm rounded-DEFAULT bg-surface-container text-primary hover:bg-surface-container-high font-label-code-sm text-label-code-sm font-bold flex items-center gap-1 transition-colors"
                  data-path="gio-hang"
                  to="/cart"
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"shopping_bag"}
                  </span>
                  {" XEM GIỎ HÀNG "}
                </Link>
                <a
                  className="px-space-md py-space-sm rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary font-label-code-sm text-label-code-sm font-bold flex items-center gap-1 transition-all"
                  href="tel:19008888"
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"support_agent"}
                  </span>
                  {" TƯ VẤN BUILD PC "}
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
      <CartToast product={added} onClose={() => setAdded(null)} />
    </div>
  );
}
