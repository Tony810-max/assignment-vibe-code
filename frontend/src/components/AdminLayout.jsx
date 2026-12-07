import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import AccountControls from "./AccountControls";
import Symbol from "./Symbol";
export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  function searchProducts(e) {
    e.preventDefault();
    navigate(
      "/admin/products?search=" +
        encodeURIComponent(new FormData(e.currentTarget).get("search") || ""),
    );
  }
  return (
    <>
      {open && (
        <button
          className="fixed inset-0 bg-surface-container-lowest/80 z-40 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Đóng menu quản trị"
        />
      )}
      <aside
        className={
          "admin-sidebar fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant/40 z-50 flex flex-col justify-between " +
          (open ? "is-open" : "")
        }
      >
        <div className="flex flex-col">
          <div className="h-16 px-space-md border-b border-outline-variant/30 flex items-center gap-space-sm">
            <img
              alt="TechPC Logo"
              className="h-7 w-8 object-contain"
              src="/favicon.svg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/favicon.svg";
              }}
            />
            <div className="flex flex-col">
              <span className="font-label-code-md text-label-code-md text-primary font-bold tracking-wider uppercase">
                {"TechPC"}
              </span>
              <span className="font-label-code-sm text-label-code-sm text-primary-fixed-dim text-[10px]">
                {"ADMIN CONTROL"}
              </span>
            </div>
          </div>
          <div className="p-space-sm">
            <div className="px-space-sm py-space-xs font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider">
              {"Bảng điều khiển"}
            </div>
            <nav
              className="flex flex-col gap-1 mt-1"
              data-active-classes="bg-surface-container-high text-primary-fixed border-l-2 border-primary-container font-medium"
              aria-label="Điều hướng quản trị"
            >
              <NavLink
                to="/admin"
                end={true}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  "flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT" +
                  (isActive
                    ? " bg-surface-container-high text-primary-fixed border-l-2 border-primary-container"
                    : "")
                }
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"dashboard"}
                </span>
                <span>{"Tổng quan"}</span>
              </NavLink>
              <NavLink
                to="/admin/products"
                end={true}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  "flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT" +
                  (isActive
                    ? " bg-surface-container-high text-primary-fixed border-l-2 border-primary-container"
                    : "")
                }
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"memory"}
                </span>
                <span>{"Quản lý sản phẩm"}</span>
              </NavLink>
              <NavLink
                to="/admin/categories"
                end={true}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  "flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT" +
                  (isActive
                    ? " bg-surface-container-high text-primary-fixed border-l-2 border-primary-container"
                    : "")
                }
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"inventory_2"}
                </span>
                <span>{"Kho linh kiện"}</span>
              </NavLink>
              <NavLink
                to="/admin/orders"
                end={true}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  "flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT" +
                  (isActive
                    ? " bg-surface-container-high text-primary-fixed border-l-2 border-primary-container"
                    : "")
                }
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"receipt_long"}
                </span>
                <span>{"Đơn hàng hệ thống"}</span>
              </NavLink>
              <button
                className="flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT"
                disabled
                title="Chức năng ngoài phạm vi hệ thống hiện tại"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"group"}
                </span>
                <span>{"Khách hàng"}</span>
              </button>
              <button
                className="flex items-center gap-space-sm px-space-sm py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all text-body-sm font-body-sm rounded-DEFAULT"
                disabled
                title="Chức năng ngoài phạm vi hệ thống hiện tại"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"settings"}
                </span>
                <span>{"Cấu hình hệ thống"}</span>
              </button>
            </nav>
          </div>
        </div>
        <div className="p-space-sm border-t border-outline-variant/30">
          <Link
            className="flex items-center justify-between px-space-sm py-space-xs bg-surface-container hover:bg-surface-container-high transition-colors rounded-DEFAULT text-on-surface-variant hover:text-primary"
            data-path="trang-chu"
            to="/"
          >
            <span className="font-label-code-sm text-label-code-sm flex items-center gap-2">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"storefront"}
              </span>
              {"Về cửa hàng"}
            </span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[14px]"
            >
              {"arrow_forward"}
            </span>
          </Link>
        </div>
      </aside>
      <div className="pl-64 admin-content">
        <header className="fixed top-0 left-64 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-outline-variant/40 z-40 flex items-center justify-between px-gutter admin-header">
          <form
            className="flex items-center gap-space-md flex-1 max-w-md"
            onSubmit={searchProducts}
          >
            <button
              type="button"
              className="lg:hidden text-primary"
              onClick={() => setOpen(true)}
              aria-label="Mở menu quản trị"
            >
              <Symbol name="menu" />
            </button>
            <div className="relative w-full">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-outline text-[18px]"
              >
                {"search"}
              </span>
              <input
                className="w-full bg-surface-container border border-outline-variant text-on-surface placeholder:text-outline pl-9 pr-space-md py-1.5 text-body-sm font-body-sm rounded-DEFAULT focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
                placeholder="Tra cứu SKU, serial number, mã đơn..."
                type="text"
                name="search"
                aria-label="Tìm kiếm quản trị"
              />
            </div>
          </form>
          <AccountControls admin />
        </header>
        <main className="admin-main w-full bg-background min-h-screen px-gutter py-space-lg">
          <Outlet />
        </main>
      </div>
    </>
  );
}
