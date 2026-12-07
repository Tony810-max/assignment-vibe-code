import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
import { api } from "../../services/api";
import {
  ApiFeedback,
  ErrorMessage,
  SuccessMessage,
} from "../../components/Feedback";
import Modal from "../../components/Modal";
import Pagination from "../../components/Pagination";
import ProductRow from "../../components/admin/ProductRow";
import ProductForm from "../../components/admin/ProductForm";
import CategoryManager from "../../components/admin/CategoryManager";
const blank = {
  name: "",
  category_id: "",
  price: "",
  stock: 0,
  image_url: "",
  description: "",
  is_active: 1,
};
export default function AdminProducts() {
  const [params, setParams] = useSearchParams();
  const products = useApi("/admin/products");
  const categories = useApi("/categories");
  const search = params.get("search") || "";
  function setSearch(value) {
    const next = new URLSearchParams(params);
    value ? next.set("search", value) : next.delete("search");
    setParams(next);
  }
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");
  const filtered = (products.data || []).filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!category || String(p.category_id) === category) &&
      (!status ||
        (status === "active"
          ? p.is_active
          : status === "hidden"
            ? !p.is_active
            : p.stock < 5)),
  );
  const activePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / 10)),
  );
  const visible = filtered.slice((activePage - 1) * 10, activePage * 10);
  function open(p) {
    setActionError("");
    setSuccess("");
    setEditing(p);
  }
  async function save(e) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const body = {
      ...Object.fromEntries(f),
      category_id: Number(f.get("category_id")),
      price: Number(f.get("price")),
      stock: Number(f.get("stock")),
      is_active: f.has("is_active") ? 1 : 0,
    };
    setBusy(true);
    setActionError("");
    try {
      await api(editing.id ? "/products/" + editing.id : "/products", {
        method: editing.id ? "PUT" : "POST",
        body,
      });
      setEditing(null);
      setSuccess("Đã lưu sản phẩm.");
      products.reload();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function changeVisibility(p, active) {
    if (busy) return;
    setBusy(true);
    setActionError("");
    setSuccess("");
    try {
      await api(
        "/products/" + p.id,
        active
          ? { method: "PUT", body: { ...p, is_active: 1 } }
          : { method: "DELETE", body: {} },
      );
      products.reload();
      setSuccess(active ? "Đã hiện sản phẩm." : "Đã ẩn sản phẩm.");
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }
  function toggle(p) {
    changeVisibility(p, !p.is_active);
  }
  function hide(p) {
    if (
      window.confirm(
        "Ẩn sản phẩm “" + p.name + "”? Dữ liệu đơn hàng cũ được giữ nguyên.",
      )
    )
      changeVisibility(p, false);
  }
  return (
    <div className="flex flex-col w-full gap-space-lg">
      <ApiFeedback
        result={products}
        empty={!filtered.length ? "Chưa có sản phẩm phù hợp." : ""}
      />
      {!editing && <ErrorMessage message={actionError} />}
      <SuccessMessage message={success} />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-sm border-b border-outline-variant/30">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-label-code-sm text-label-code-sm uppercase tracking-widest text-primary-fixed-dim">
              {"MODULE // KHO & SẢN PHẨM"}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
            <span className="font-label-code-sm text-label-code-sm text-outline font-mono">
              {"DB_REV.2024_Q4"}
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
            {"Quản lý Sản phẩm & Danh mục"}
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-2xl">
            {
              "Quản trị danh mục phần cứng linh kiện PC, kiểm soát trạng thái niêm yết, cấu hình SKU và định mức tồn kho an toàn."
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm overflow-x-auto py-1">
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"TỔNG SKU"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
              {products.data?.length || 0}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"ĐANG BÁN"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-tertiary-fixed font-bold">
              {products.data?.filter((p) => p.is_active).length || 0}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[130px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-error">
              {"CẢNH BÁO TỒN"}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-error animate-ping"></span>
              <span className="font-label-code-lg text-label-code-lg text-error font-bold">
                {(products.data?.filter((p) => p.stock < 5).length || 0) +
                  " MÃ"}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-low p-space-md rounded-DEFAULT shadow-sm flex flex-col lg:flex-row gap-space-md justify-between items-stretch lg:items-center">
        <div className="flex flex-wrap items-center gap-space-sm flex-1">
          <div className="relative min-w-[260px] flex-1 max-w-md">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-outline text-[18px]"
            >
              {"search"}
            </span>
            <input
              className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline/70 pl-9 pr-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container transition-all"
              id="searchInput"
              placeholder="Tìm theo tên linh kiện, mã SKU, hãng..."
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Tìm kiếm sản phẩm quản trị"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none bg-surface-container-lowest text-on-surface font-body-sm text-body-sm pl-space-md pr-8 py-2 rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container cursor-pointer"
              id="categoryFilter"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              aria-label="Danh mục lọc"
            >
              <option value="">
                Tất cả linh kiện ({products.data?.length || 0})
              </option>
              {categories.data?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-outline text-[18px]"
            >
              {"expand_more"}
            </span>
          </div>
          <div className="relative">
            <select
              className="appearance-none bg-surface-container-lowest text-on-surface font-body-sm text-body-sm pl-space-md pr-8 py-2 rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container cursor-pointer"
              id="statusFilter"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="active">Đang bán</option>
              <option value="hidden">Đã ẩn</option>
              <option value="low">Tồn kho thấp</option>
            </select>
            <span
              aria-hidden="true"
              className="material-symbols-outlined pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-outline text-[18px]"
            >
              {"tune"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-sm justify-end">
          <a
            className="flex items-center gap-1.5 px-space-md py-2 bg-surface-container hover:bg-surface-container-high text-secondary-fixed font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all"
            href="#category-manager-section"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"folder_managed"}
            </span>
            <span>{"DANH MỤC PHẦN CỨNG"}</span>
          </a>
          <button
            className="flex items-center gap-2 px-space-lg py-2 bg-primary-container hover:bg-primary-fixed-dim text-surface-container-lowest font-label-code-md text-label-code-md font-bold uppercase tracking-wider rounded-DEFAULT shadow-lg transition-transform active:translate-y-0.5"
            id="openCreateModalBtn"
            onClick={() => open(blank)}
            disabled={busy || !categories.data?.length}
            aria-label="Thêm sản phẩm"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              {"add_box"}
            </span>
            <span>{"+ THÊM SẢN PHẨM MỚI"}</span>
          </button>
        </div>
      </div>
      <div className="bg-surface-container-low rounded-DEFAULT overflow-hidden shadow-sm flex flex-col">
        <div className="px-space-md py-space-xs bg-surface-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-label-code-sm text-label-code-sm text-on-surface-variant font-mono">
              {"BẢNG DỮ LIỆU TỒN KHO LINH KIỆN (TECHPC_CORE_TABLE)"}
            </span>
          </div>
          <div className="flex items-center gap-3 font-label-code-sm text-label-code-sm text-outline">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed"></span>
              {" Đang bán"}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
              {" Đã ẩn"}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
              {" Tồn kho nguy cấp"}
            </span>
          </div>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest border-b-2 border-surface-container-highest">
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider w-20">
                  {"Ảnh"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider min-w-[260px]">
                  {"Tên Linh Kiện & SKU"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider">
                  {"Danh mục"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-right">
                  {"Giá niêm yết (VNĐ)"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-center">
                  {"Tồn kho"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-center">
                  {"Trạng thái"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-right min-w-[160px]">
                  {"Thao tác"}
                </th>
              </tr>
            </thead>
            <tbody
              className="divide-y divide-surface-container"
              id="productTableBody"
            >
              {visible.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  onEdit={open}
                  onToggle={toggle}
                  onHide={hide}
                  busy={busy}
                />
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-space-md py-space-sm bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <span className="font-label-code-sm text-label-code-sm text-outline">
            {filtered.length + " sản phẩm"}
          </span>
          <div className="flex items-center gap-1">
            <Pagination
              page={activePage}
              total={filtered.length}
              pageSize={10}
              onChange={setPage}
            />
          </div>
        </div>
      </div>
      <ApiFeedback result={categories} />
      <CategoryManager
        categories={categories.data || []}
        products={products.data || []}
        reload={() => {
          categories.reload();
          products.reload();
        }}
      />
      {editing && (
        <Modal
          title={editing.id ? "Sửa sản phẩm" : "Thêm sản phẩm"}
          busy={busy}
          onClose={() => setEditing(null)}
        >
          <ProductForm
            {...{ editing, busy }}
            categories={categories.data || []}
            error={actionError}
            onSave={save}
            onClose={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
