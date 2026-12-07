import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ErrorMessage } from "../components/Feedback";
import Symbol from "../components/Symbol";

export default function Register() {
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
      : null;
  const destination = (account) =>
    from?.startsWith("/admin") && account.role !== "admin"
      ? "/"
      : from || (account.role === "admin" ? "/admin" : "/");
  if (user) return <Navigate to={destination(user)} replace />;
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const password = form.get("password");
    if (password !== form.get("confirm_password")) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const account = await authenticate("register", {
        name: form.get("name"),
        email: form.get("email"),
        password,
      });
      navigate(destination(account), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="px-gutter py-space-xl flex items-center justify-center min-h-[75vh]">
      <section className="w-full max-w-md bg-surface-container-low border border-outline-variant/40 rounded-lg overflow-hidden">
        <div className="p-space-lg border-b border-outline-variant/40 bg-surface-container-lowest">
          <Symbol
            name="person_pin"
            className="text-primary-fixed text-[32px] mb-space-sm"
          />
          <p className="font-label-code-sm text-label-code-sm text-primary-fixed-dim uppercase tracking-wider">
            TECHPC // CUSTOMER ACCESS
          </p>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile mt-space-sm">
            Đăng ký tài khoản
          </h1>
          <p className="text-body-sm text-on-surface-variant mt-space-xs">
            Tạo tài khoản khách hàng để đặt hàng COD.
          </p>
        </div>
        <form className="form-stack p-space-lg" onSubmit={submit}>
          <label>
            Họ và tên
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Nhập họ và tên"
              maxLength={100}
              required
            />
          </label>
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
                autoComplete="new-password"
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
          <label>
            Xác nhận mật khẩu
            <input
              type={visible ? "text" : "password"}
              name="confirm_password"
              aria-label="Xác nhận mật khẩu"
              autoComplete="new-password"
              placeholder="Nhập lại mật khẩu"
              maxLength={72}
              required
            />
          </label>
          <ErrorMessage message={error} />
          <button
            className="primary-button w-full uppercase"
            disabled={busy || loading}
          >
            {busy ? "Đang tạo tài khoản…" : "Đăng ký"}
            <Symbol name="arrow_forward" className="text-[18px]" />
          </button>
          <p className="text-body-sm text-on-surface-variant">
            Đã có tài khoản?{" "}
            <Link
              to="/login"
              state={from ? { from } : undefined}
              className="text-primary hover:underline"
            >
              Đăng nhập
            </Link>
          </p>
          <Link
            to="/"
            className="text-body-sm text-on-surface-variant hover:text-primary"
          >
            ← Quay lại cửa hàng
          </Link>
        </form>
      </section>
    </div>
  );
}
