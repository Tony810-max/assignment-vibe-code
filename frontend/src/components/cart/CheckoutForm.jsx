import { Link } from "react-router-dom";
import { ErrorMessage } from "../Feedback";
export default function CheckoutForm({ user, cart, busy, error, submit }) {
  return (
    <form
      className="bg-surface-container-low p-space-md rounded-DEFAULT space-y-space-md"
      id="checkout-form"
      onSubmit={submit}
    >
      <ErrorMessage message={error} />
      {cart.invalid && (
        <ErrorMessage message="Vui lòng cập nhật giỏ hàng: có linh kiện ngừng bán hoặc không đủ tồn kho." />
      )}
      {!user && !cart.invalid && !cart.error && !!cart.items.length && (
        <Link className="text-primary underline text-body-sm" to="/checkout">
          Tiến hành đặt hàng → Đăng nhập
        </Link>
      )}
      <div className="flex items-center gap-space-xs pb-space-xs">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-primary"
        >
          {"person_pin"}
        </span>
        <h3 className="font-headline-md text-headline-md text-on-surface">
          {"Thông Tin Người Nhận"}
        </h3>
      </div>
      <div className="space-y-1">
        <label
          className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase"
          htmlFor="recipient-name"
        >
          {" Họ và tên người nhận "}
          <span className="text-error">{"*"}</span>
        </label>
        <div className="relative">
          <input
            className="w-full bg-surface-container-lowest text-on-surface px-space-sm py-space-xs rounded-DEFAULT font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary-container placeholder:text-outline"
            id="recipient-name"
            placeholder="Ví dụ: Nguyễn Văn Hưng"
            required
            type="text"
            name="receiver_name"
            defaultValue={user?.name || ""}
            maxLength="100"
            aria-label="Tên người nhận"
            autoComplete="shipping name"
          />
        </div>
      </div>
      <div className="space-y-1">
        <label
          className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase"
          htmlFor="recipient-phone"
        >
          {" Số điện thoại liên lạc "}
          <span className="text-error">{"*"}</span>
        </label>
        <div className="relative">
          <input
            className="w-full bg-surface-container-lowest text-on-surface px-space-sm py-space-xs rounded-DEFAULT font-label-code-md text-label-code-md focus:outline-none focus:ring-1 focus:ring-primary-container placeholder:text-outline"
            id="recipient-phone"
            pattern="(0[0-9]{9}|[+]84[0-9]{9})"
            placeholder="0901234567"
            required
            type="tel"
            name="phone"
            defaultValue={""}
            maxLength="20"
            aria-label="Số điện thoại"
            autoComplete="shipping tel"
          />
        </div>
      </div>
      <div className="space-y-1">
        <label
          className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase"
          htmlFor="recipient-address"
        >
          {" Địa chỉ giao hàng chi tiết "}
          <span className="text-error">{"*"}</span>
        </label>
        <textarea
          className="w-full bg-surface-container-lowest text-on-surface p-space-sm rounded-DEFAULT font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary-container placeholder:text-outline"
          id="recipient-address"
          placeholder="Số nhà, tên đường, Phường/Xã, Quận/Huyện, Tỉnh/Thành phố..."
          required
          rows="3"
          name="address"
          defaultValue={""}
          maxLength="255"
          aria-label="Địa chỉ giao hàng"
          autoComplete="shipping street-address"
          minLength="10"
        ></textarea>
      </div>
      <div className="space-y-1">
        <label
          className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase"
          htmlFor="recipient-note"
        >
          {" Ghi chú giao hàng (Tùy chọn) "}
        </label>
        <input
          className="w-full bg-surface-container-lowest text-on-surface px-space-sm py-space-xs rounded-DEFAULT font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container placeholder:text-outline"
          id="recipient-note"
          placeholder="Ví dụ: Giao trong giờ hành chính, gọi trước 15 phút..."
          type="text"
          name="note"
          defaultValue={""}
          maxLength="255"
        />
      </div>
      <div className="flex items-start gap-space-xs pt-space-xs">
        <input
          defaultChecked
          className="mt-1 w-4 h-4 rounded-DEFAULT bg-surface-container-lowest accent-primary-container cursor-pointer"
          id="cod-consent"
          required
          type="checkbox"
        />
        <label
          className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none"
          htmlFor="cod-consent"
        >
          {
            " Tôi xác nhận thông tin nhận hàng chính xác và cam kết thanh toán tiền mặt đúng số tiền đơn hàng khi nhận linh kiện. "
          }
        </label>
      </div>
      <button
        className="w-full bg-primary-container hover:bg-primary-fixed text-on-primary-container font-label-code-lg text-label-code-lg font-bold py-space-sm px-space-md rounded-DEFAULT flex items-center justify-center gap-space-sm transition-all shadow-[0_0_20px_rgba(0,240,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.45)] uppercase"
        id="submit-order-btn"
        type="submit"
        disabled={
          busy ||
          cart.loading ||
          !!cart.error ||
          cart.invalid ||
          !cart.items.length
        }
      >
        <span
          aria-hidden="true"
          className="material-symbols-outlined font-bold"
        >
          {"check_circle"}
        </span>
        <span>{busy ? "Đang đặt hàng…" : "Xác Nhận Đặt Hàng COD"}</span>
      </button>
    </form>
  );
}
