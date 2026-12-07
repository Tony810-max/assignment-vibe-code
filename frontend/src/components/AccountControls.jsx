import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Symbol from "./Symbol";
import { ErrorMessage } from "./Feedback";

export default function AccountControls({ admin = false }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function signOut() {
    setBusy(true);
    try {
      await logout();
      navigate(admin ? "/admin/login" : "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex items-center gap-space-md">
      {!admin && (
        <Link
          className="relative p-space-xs text-on-surface-variant hover:text-primary flex items-center justify-center"
          to="/cart"
          aria-label={`Giỏ hàng (${count})`}
        >
          <Symbol name="shopping_cart" />
          <span
            aria-live="polite"
            className="absolute -top-1 -right-1 bg-primary-container text-on-primary-container text-label-code-sm font-label-code-sm px-1.5 rounded-full font-bold shadow-[0_0_8px_rgba(0,240,255,0.4)]"
          >
            {count}
          </span>
        </Link>
      )}
      <div className="h-6 w-px bg-outline-variant/60" />
      <div className="flex items-center gap-space-sm">
        <span className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container-high text-primary flex items-center justify-center">
          <Symbol
            name={admin ? "admin_panel_settings" : "person"}
            className="text-[20px]"
          />
        </span>
        {user ? (
          <>
            <div className="hidden lg:flex flex-col text-left max-w-36 min-w-0">
              <span className="font-label-code-sm text-label-code-sm text-on-surface truncate">
                {user.name}
              </span>
              <span className="font-label-code-sm text-label-code-sm text-primary-fixed-dim">
                {admin ? "ADMINISTRATOR" : "ONLINE"}
              </span>
            </div>
            <button
              className="text-outline hover:text-primary text-body-sm"
              aria-label="Đăng xuất"
              disabled={busy}
              onClick={signOut}
            >
              <Symbol name="logout" className="text-[18px]" />
            </button>
          </>
        ) : (
          <Link
            className="font-label-code-sm text-label-code-sm text-primary whitespace-nowrap"
            to="/login"
          >
            Đăng nhập
          </Link>
        )}
      </div>
      {error && (
        <div className="fixed top-16 right-space-sm max-w-sm">
          <ErrorMessage message={error} />
        </div>
      )}
    </div>
  );
}
