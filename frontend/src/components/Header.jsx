import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import AccountControls from "./AccountControls";
import Symbol from "./Symbol";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  function searchProducts(event) {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get("search").trim();
    navigate("/products" + (q ? "?search=" + encodeURIComponent(q) : ""));
  }
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-outline-variant/40 site-header">
      <div className="h-16 w-full px-gutter flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-lg">
          <Link
            className="flex items-center gap-space-sm group"
            data-path="trang-chu"
            to="/"
          >
            <img
              alt="TechPC Logo"
              className="h-8 w-8 object-contain"
              src="/favicon.svg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/favicon.svg";
              }}
            />
            <span className="font-label-code-lg text-label-code-lg text-primary tracking-wider uppercase font-bold">
              {"TechPC"}
            </span>
          </Link>
          <nav
            className={`store-nav ${open ? "is-open" : ""} hidden xl:flex items-center gap-space-xs`}
            data-active-classes="bg-surface-container-high text-primary-fixed border border-primary-container/40 rounded-DEFAULT"
            aria-label="Điều hướng cửa hàng"
          >
            <NavLink
              end={true}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "px-space-sm py-space-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-DEFAULT font-body-md text-body-md" +
                (isActive
                  ? " bg-surface-container-high text-primary-fixed border border-primary-container/40"
                  : "")
              }
              to="/"
            >
              {"Trang chủ"}
            </NavLink>
            <NavLink
              end={true}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "px-space-sm py-space-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-DEFAULT font-body-md text-body-md" +
                (isActive
                  ? " bg-surface-container-high text-primary-fixed border border-primary-container/40"
                  : "")
              }
              to="/products"
            >
              {"Sản phẩm"}
            </NavLink>
            <NavLink
              end={true}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "px-space-sm py-space-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-DEFAULT font-body-md text-body-md" +
                (isActive
                  ? " bg-surface-container-high text-primary-fixed border border-primary-container/40"
                  : "")
              }
              to="/cart"
            >
              {"Giỏ hàng"}
            </NavLink>
            <NavLink
              end={true}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "px-space-sm py-space-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-DEFAULT font-body-md text-body-md" +
                (isActive
                  ? " bg-surface-container-high text-primary-fixed border border-primary-container/40"
                  : "")
              }
              to="/my-orders"
            >
              {"Đơn hàng của tôi"}
            </NavLink>
            <NavLink
              end={true}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "px-space-sm py-space-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-DEFAULT font-body-md text-body-md" +
                (isActive
                  ? " bg-surface-container-high text-primary-fixed border border-primary-container/40"
                  : "")
              }
              to="/admin"
            >
              {"Quản trị Admin"}
            </NavLink>
          </nav>
        </div>
        <form
          className="flex-1 max-w-xl mx-space-md hidden md:block"
          onSubmit={searchProducts}
        >
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-space-sm text-outline pointer-events-none text-[18px]"
            >
              {"search"}
            </span>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline pl-9 pr-space-md py-space-xs text-body-sm font-body-sm rounded-DEFAULT focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
              placeholder="Tìm kiếm linh kiện CPU, GPU, RAM, SSD..."
              type="search"
              name="search"
              aria-label="Tìm kiếm toàn cửa hàng"
            />
          </div>
        </form>
        <AccountControls />
        <button
          type="button"
          className="xl:hidden p-1 text-primary"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Symbol name="menu" />
        </button>
      </div>
    </header>
  );
}
