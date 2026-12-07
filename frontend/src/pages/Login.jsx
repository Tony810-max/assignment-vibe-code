import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ErrorMessage } from "../components/Feedback";
import Symbol from "../components/Symbol";

export default function Login({ admin = false }) {
  const { user, loading, authenticate } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const requested = location.state?.from;
  const from =
    typeof requested === "string" &&
    requested.startsWith("/") &&
    !requested.startsWith("//") &&
    !["/login", "/register", "/admin/login"].includes(requested.split("?")[0])
      ? requested
      : admin
        ? "/admin"
        : null;
  const destination = (account) =>
    from?.startsWith("/admin") && account.role !== "admin"
      ? "/"
      : from || (account.role === "admin" ? "/admin" : "/");
  if (user) return <Navigate to={destination(user)} replace />;
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const account = await authenticate(
        "login",
        Object.fromEntries(new FormData(event.currentTarget)),
      );
      navigate(destination(account), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  const form = (
    <section className="w-full max-w-md bg-surface-container-low border border-outline-variant/40 rounded-lg overflow-hidden">
      <div className="p-space-lg border-b border-outline-variant/40 bg-surface-container-lowest">
        <Symbol
          name={admin ? "admin_panel_settings" : "person_pin"}
          className="text-primary-fixed text-[32px] mb-space-sm"
        />
        <p className="font-label-code-sm text-label-code-sm text-primary-fixed-dim uppercase tracking-wider">
          {admin ? "TECHPC // ADMIN CONTROL" : "TECHPC // CUSTOMER ACCESS"}
        </p>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile mt-space-sm">
          {admin ? "Đăng nhập quản trị" : "Đăng nhập"}
        </h1>
        <p className="text-body-sm text-on-surface-variant mt-space-xs">
          Đăng nhập bằng tài khoản đã được cấp quyền.
        </p>
      </div>
      <form className="form-stack p-space-lg" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="username"
            placeholder="Nhập địa chỉ email"
            maxLength={150}
            required
          />
        </label>
        <label>
          Mật khẩu
          <span className="relative">
            <input
              className="!pr-12"
              type={visible ? "text" : "password"}
              name="password"
              aria-label="Mật khẩu"
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
              maxLength={72}
              required
            />
            <button
              type="button"
              className="absolute right-space-sm top-1/2 -translate-y-1/2 text-outline hover:text-primary"
              onClick={() => setVisible(!visible)}
              aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              aria-pressed={visible}
            >
              <Symbol
                name={visible ? "visibility_off" : "visibility"}
                className="text-[20px]"
              />
            </button>
          </span>
        </label>
        <ErrorMessage message={error} />
        <button
          className="primary-button w-full uppercase"
          disabled={busy || loading}
        >
          {busy ? "Đang đăng nhập…" : "Đăng nhập"}
          <Symbol name="arrow_forward" className="text-[18px]" />
        </button>
        {!admin && (
          <p className="text-body-sm text-on-surface-variant">
            Chưa có tài khoản?{" "}
            <Link
              to="/register"
              state={location.state ?? undefined}
              className="text-primary hover:underline"
            >
              Đăng ký
            </Link>
          </p>
        )}
        <Link
          to="/"
          className="text-body-sm text-on-surface-variant hover:text-primary"
        >
          ← Quay lại cửa hàng
        </Link>
      </form>
    </section>
  );
  return admin ? (
    <main className="min-h-screen bg-background grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-16 bg-surface-container-lowest border-r border-outline-variant/40">
        <Link
          to="/"
          className="font-label-code-lg text-label-code-lg text-primary font-bold flex items-center gap-space-sm"
        >
          <Symbol name="memory" />
          TECHPC
        </Link>
        <div>
          <p className="font-label-code-sm text-label-code-sm text-primary-fixed-dim mb-space-md">
            HỆ THỐNG QUẢN TRỊ TRUNG TÂM
          </p>
          <h2 className="font-headline-xl text-headline-xl">
            Quản lý phần cứng.
            <br />
            <span className="text-primary-container">Kiểm soát hệ thống.</span>
          </h2>
          <p className="mt-space-lg text-on-surface-variant">
            Sản phẩm, danh mục, tồn kho và đơn hàng trong một không gian vận
            hành.
          </p>
          <div className="mt-space-lg flex gap-space-md font-label-code-sm text-label-code-sm text-primary">
            <span>INVENTORY</span>
            <span>ORDERS</span>
            <span>REVENUE</span>
          </div>
        </div>
        <span className="font-label-code-sm text-label-code-sm text-outline">
          TECHPC // ADMIN CONTROL
        </span>
      </div>
      <div className="flex items-center justify-center p-space-lg">{form}</div>
    </main>
  ) : (
    <div className="px-gutter py-space-xl flex items-center justify-center min-h-[75vh]">
      {form}
    </div>
  );
}
