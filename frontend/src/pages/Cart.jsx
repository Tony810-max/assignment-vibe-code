import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCartProducts } from "../hooks/useCartProducts";
import { api } from "../services/api";
import { money } from "../utils/format";
import Modal from "../components/Modal";
import CartItem from "../components/cart/CartItem";
import CheckoutForm from "../components/cart/CheckoutForm";
import { ApiFeedback, ErrorMessage, EmptyState } from "../components/Feedback";
export default function Cart() {
  const { user } = useAuth();
  const cart = useCartProducts();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(null);
  async function submit(event) {
    event.preventDefault();
    if (
      busy ||
      cart.loading ||
      cart.error ||
      cart.invalid ||
      !cart.items.length
    )
      return;
    if (!user) {
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }
    const f = new FormData(event.currentTarget);
    const note = String(f.get("note") || "").trim();
    const address =
      String(f.get("address")).trim() + (note ? " — Ghi chú: " + note : "");
    if (address.length > 255) {
      setError("Địa chỉ và ghi chú cộng lại tối đa 255 ký tự.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const order = await api("/orders", {
        method: "POST",
        body: {
          receiver_name: f.get("receiver_name"),
          phone: f.get("phone"),
          address,
          items: cart.items.map((p) => ({
            product_id: p.id,
            quantity: p.quantity,
          })),
        },
      });
      setPlaced({ ...order, total_amount: order.total_amount ?? cart.total });
      cart.clear();
    } catch (err) {
      if (err.status === 401)
        navigate("/login", { state: { from: "/checkout" } });
      else {
        setError(err.message);
        cart.reload();
      }
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="checkout-page flex flex-col w-full">
      <div className="w-full px-gutter py-space-lg max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-md mb-space-md">
          <div className="checkout-breadcrumb flex flex-wrap items-center gap-space-xs font-label-code-sm text-label-code-sm">
            <span className="text-outline uppercase tracking-wider">
              {"SECURE_CHECKOUT"}
            </span>
            <span className="text-outline-variant">{"/"}</span>
            <span className="text-primary-fixed uppercase tracking-wider">
              {"PROTOCOL_V3.8"}
            </span>
            <span className="text-outline-variant">{"/"}</span>
            <span className="text-tertiary-fixed flex items-center gap-1 font-bold">
              <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse"></span>
              {" ACTIVE_TRANSACTION "}
            </span>
          </div>
          <div className="flex items-center gap-space-sm bg-surface-container-high px-space-sm py-space-xs rounded-DEFAULT">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px] text-tertiary-fixed"
            >
              {"verified_user"}
            </span>
            <div className="flex flex-col">
              <span className="font-label-code-sm text-label-code-sm text-on-surface">
                {"Tài khoản: "}
                <span className="text-primary font-bold">
                  {user?.name || "Khách"}
                </span>
              </span>
              <span className="font-label-code-sm text-label-code-sm text-outline">
                {user ? "ID: #" + user.id : "Đăng nhập để đặt hàng"}
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-DEFAULT flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary-fixed-dim"
                >
                  {"inventory_2"}
                </span>
                <div>
                  <h1 className="font-headline-md text-headline-md text-on-surface">
                    {"Kiểm Kê Giỏ Hàng"}
                  </h1>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Giỏ hàng có {cart.count} sản phẩm · Đối chiếu giá và tồn kho
                    từ hệ thống
                  </p>
                </div>
              </div>
              <button
                className="font-label-code-sm text-label-code-sm text-outline hover:text-error transition-colors flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded-DEFAULT"
                id="clear-cart-btn"
                onClick={() => {
                  if (window.confirm("Xóa toàn bộ giỏ hàng?")) cart.clear();
                }}
                disabled={!cart.items.length || busy}
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[15px]"
                >
                  {"delete_sweep"}
                </span>
                <span>{"XÓA TOÀN BỘ"}</span>
              </button>
            </div>
            <div className="flex flex-col gap-space-xs" id="cart-items-wrapper">
              <ErrorMessage message={cart.storageError} />
              <ApiFeedback result={cart} />
              {!cart.items.length ? (
                <EmptyState>
                  Giỏ hàng đang trống.{" "}
                  <Link className="text-primary underline" to="/products">
                    Khám phá sản phẩm →
                  </Link>
                </EmptyState>
              ) : (
                cart.items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    update={cart.update}
                    remove={cart.remove}
                  />
                ))
              )}
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
              <div className="flex items-center gap-space-sm">
                <div className="p-space-xs bg-surface-container rounded-DEFAULT text-primary-fixed">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[24px]"
                  >
                    {"verified"}
                  </span>
                </div>
                <div>
                  <h4 className="font-label-code-md text-label-code-md text-on-surface uppercase">
                    {"Bảo Hành Điện Tử Serial Number"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Nguyên seal, tem niêm phong chuẩn OEM, đổi mới trong 30 ngày."
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-space-xs text-tertiary-fixed font-label-code-sm text-label-code-sm uppercase bg-surface-container-high px-space-sm py-1 rounded-DEFAULT shrink-0">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px]"
                >
                  {"health_and_safety"}
                </span>
                <span>{"100% Genuine"}</span>
              </div>
            </div>
            <div className="bg-surface-container p-space-md rounded-DEFAULT">
              <div className="flex items-center justify-between pb-space-xs mb-space-xs">
                <span className="font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider">
                  {"THÔNG SỐ TIẾP NHẬN PHẦN CỨNG"}
                </span>
                <span className="font-label-code-sm text-label-code-sm text-primary">
                  {"BUFFER_READY"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-space-sm text-center">
                <div className="bg-surface-container-lowest p-space-xs rounded-DEFAULT">
                  <span className="font-label-code-sm text-label-code-sm text-outline block">
                    {"ĐÓNG GÓI"}
                  </span>
                  <span className="font-label-code-md text-label-code-md text-on-surface font-bold">
                    {"Chống Tĩnh Điện ESD"}
                  </span>
                </div>
                <div className="bg-surface-container-lowest p-space-xs rounded-DEFAULT">
                  <span className="font-label-code-sm text-label-code-sm text-outline block">
                    {"VẬN CHUYỂN"}
                  </span>
                  <span className="font-label-code-md text-label-code-md text-tertiary-fixed font-bold">
                    {"Hỏa Tốc 24H"}
                  </span>
                </div>
                <div className="bg-surface-container-lowest p-space-xs rounded-DEFAULT">
                  <span className="font-label-code-sm text-label-code-sm text-outline block">
                    {"KIỂM TRA"}
                  </span>
                  <span className="font-label-code-md text-label-code-md text-primary-fixed-dim font-bold">
                    {"Đồng Kiểm Khi Nhận"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-space-md sticky top-20">
            <div className="bg-surface-container-high p-space-md rounded-DEFAULT shadow-xl">
              <div className="flex items-center justify-between pb-space-sm mb-space-sm">
                <span className="font-label-code-md text-label-code-md text-primary font-bold uppercase tracking-wider flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    {"receipt_long"}
                  </span>
                  {" Hạch Toán Đơn Hàng "}
                </span>
                <span className="font-label-code-sm text-label-code-sm text-outline">
                  {"CURRENCY: VND"}
                </span>
              </div>
              <div className="space-y-space-xs font-label-code-md text-label-code-md">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{"Tạm tính linh kiện:"}</span>
                  <span className="font-bold text-on-surface" id="subtotal-val">
                    {money(cart.total)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    {" Phí vận chuyển COD: "}
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[14px] text-tertiary cursor-help"
                      title="Miễn phí giao hàng COD toàn quốc"
                    >
                      {"info"}
                    </span>
                  </span>
                  <span className="text-tertiary-fixed font-bold uppercase">
                    {"0 ₫ (Miễn Phí)"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{"Bảo hiểm rủi ro phần cứng:"}</span>
                  <span className="text-tertiary-fixed font-bold uppercase">
                    {"0 ₫ (Bao Trọn)"}
                  </span>
                </div>
                <div className="h-px bg-outline-variant/40 my-space-sm"></div>
                <div className="flex justify-between items-baseline pt-space-xs">
                  <div className="flex flex-col">
                    <span className="font-body-md text-body-md text-on-surface font-bold uppercase">
                      {"TỔNG CỘNG THANH TOÁN:"}
                    </span>
                    <span className="font-label-code-sm text-label-code-sm text-outline">
                      {"Thanh toán tiền mặt khi kiểm tra nhận hàng"}
                    </span>
                  </div>
                  <span
                    className="font-label-code-lg text-label-code-lg text-primary font-bold tracking-tight"
                    id="total-val"
                  >
                    {money(cart.total)}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container p-space-md rounded-DEFAULT relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 opacity-5 pointer-events-none">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[130px] text-primary"
                >
                  {"payments"}
                </span>
              </div>
              <div className="flex items-start gap-space-sm">
                <div className="p-space-xs bg-primary-container/10 text-primary-fixed-dim rounded-DEFAULT shrink-0 mt-0.5">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[24px]"
                  >
                    {"local_shipping"}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-space-xs">
                    <span className="font-label-code-md text-label-code-md text-primary-fixed font-bold uppercase">
                      {"Phương thức thanh toán COD"}
                    </span>
                    <span className="font-label-code-sm text-label-code-sm bg-tertiary/10 text-tertiary-fixed px-1.5 py-0.2 rounded-DEFAULT">
                      {"TIN CẬY 100%"}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    {
                      " Khách hàng được quyền mở hộp kiểm tra đúng mẫu mã, tem bảo hành, linh kiện nguyên vẹn trước khi thanh toán tiền mặt cho nhân viên giao vận. "
                    }
                  </p>
                </div>
              </div>
            </div>
            <CheckoutForm {...{ user, cart, busy, error, submit }} />
            <div className="flex items-center justify-between text-outline font-label-code-sm text-label-code-sm px-space-xs">
              <span className="flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[14px]"
                >
                  {"lock"}
                </span>
                {" 256-BIT SSL PROTECTED "}
              </span>
              <span className="flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[14px]"
                >
                  {"local_police"}
                </span>
                {" CHÍNH HÃNG PHÂN PHỐI "}
              </span>
            </div>
          </div>
        </div>
        {placed && (
          <Modal
            title="Đặt hàng thành công"
            onClose={() => navigate("/my-orders")}
          >
            {" "}
            <div className="bg-surface-container-high max-w-lg w-full p-space-lg rounded-DEFAULT shadow-2xl space-y-space-md">
              <div className="flex items-center gap-space-sm text-tertiary-fixed">
                <div className="p-space-sm bg-surface-container rounded-full flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[36px] text-tertiary-fixed"
                  >
                    {"task_alt"}
                  </span>
                </div>
                <div>
                  <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
                    {"TRANSACTION_STATUS: SUCCESS"}
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-on-surface">
                    {"ĐẶT HÀNG THÀNH CÔNG!"}
                  </h3>
                </div>
              </div>
              <div className="bg-surface-container p-space-md rounded-DEFAULT space-y-space-xs font-label-code-md text-label-code-md">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {"Mã Đơn Hàng:"}
                  </span>
                  <span
                    className="text-primary font-bold"
                    id="modal-order-code"
                  >
                    {"#ORD-" + placed.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {"Phương thức:"}
                  </span>
                  <span className="text-tertiary-fixed font-bold">
                    {"COD (Thu tiền khi nhận)"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {"Tổng thanh toán:"}
                  </span>
                  <span
                    className="text-on-surface font-bold"
                    id="modal-total-amount"
                  >
                    {money(placed.total_amount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {"Thời gian dự kiến:"}
                  </span>
                  <span className="text-on-surface">
                    {"24 - 48 Giờ làm việc"}
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  " Nhân viên tổng đài TechPC sẽ liên hệ qua số điện thoại của bạn trong 15 phút tới để kích hoạt xuất kho linh kiện. "
                }
              </p>
              <div className="flex items-center gap-space-sm pt-space-xs">
                <button
                  className="flex-1 bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-code-md text-label-code-md py-space-xs px-space-sm rounded-DEFAULT uppercase transition-colors"
                  id="modal-track-btn"
                  onClick={() =>
                    navigate("/my-orders", {
                      state: {
                        message:
                          "Đặt hàng COD thành công. Mã đơn #" + placed.id,
                      },
                    })
                  }
                >
                  {" Theo Dõi Đơn Hàng "}
                </button>
                <button
                  className="flex-1 bg-primary-container text-on-primary-container font-label-code-md text-label-code-md font-bold py-space-xs px-space-sm rounded-DEFAULT uppercase transition-all shadow-[0_0_12px_rgba(0,240,255,0.3)]"
                  id="modal-continue-btn"
                  onClick={() => navigate("/products")}
                >
                  {" Tiếp Tục Mua Sắm "}
                </button>
              </div>
            </div>{" "}
          </Modal>
        )}
      </div>
    </div>
  );
}
