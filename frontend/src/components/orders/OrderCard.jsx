import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import { useCart } from "../../context/CartContext";
import { money, date, statuses } from "../../utils/format";
import Symbol from "../Symbol";
import StatusBadge from "../StatusBadge";
import Modal from "../Modal";
import OrderDetail from "../OrderDetail";
import OrderItem from "./OrderItem";
import { ErrorMessage } from "../Feedback";
const progressWidth = {
  pending: "10%",
  confirmed: "35%",
  shipping: "75%",
  delivered: "100%",
  cancelled: "0%",
};
export default function OrderCard({ order }) {
  const cart = useCart();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function buyAgain() {
    setBusy(true);
    setError("");
    try {
      const products = await Promise.all(
        order.items.map((item) =>
          item.product_id
            ? api("/products/" + item.product_id)
            : Promise.reject(new Error("Có linh kiện đã ngừng bán.")),
        ),
      );
      cart.addMany(
        products.map((product, i) => ({
          product,
          quantity: order.items[i].quantity,
        })),
      );
      navigate("/cart");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="order-card bg-surface-container-lowest rounded-xl overflow-hidden shadow-lg transition-transform hover:-translate-y-0.5 order-detail">
      <div className="bg-surface-container-low px-space-lg py-space-md flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-md flex-wrap">
          <span className="font-label-code-lg text-label-code-lg text-primary font-bold tracking-tight">
            {"#ORD-" + order.id}
          </span>
          <span className="font-label-code-sm text-label-code-sm text-on-surface-variant flex items-center gap-1">
            <Symbol
              name="calendar_today"
              className="text-[15px] text-outline"
            />
            {date(order.created_at)}
          </span>
          <span className="font-label-code-sm text-label-code-sm bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-DEFAULT">
            {"COD"}
          </span>
        </div>
        <div className="flex items-center gap-space-xs bg-secondary-container/20 text-secondary-fixed px-space-md py-space-xs rounded-full shadow-sm">
          <StatusBadge status={order.status} />
        </div>
      </div>
      <div className="p-space-lg space-y-space-md">
        <div className="bg-surface-container p-space-md rounded-lg space-y-space-xs">
          <div className="flex items-center justify-between text-on-surface-variant font-label-code-sm text-label-code-sm">
            <span className="text-primary-fixed-dim font-bold flex items-center gap-1">
              <Symbol name="local_shipping" className="text-[16px]" />
              {statuses[order.status]}
            </span>
            <span className="text-outline">
              {order.status === "delivered"
                ? "Đã hoàn tất"
                : order.status === "cancelled"
                  ? "Đã hủy"
                  : "Thanh toán khi nhận hàng"}
            </span>
          </div>
          <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-primary-container h-full rounded-full "
              style={{ width: progressWidth[order.status] }}
            ></div>
          </div>
        </div>
        <div className="space-y-space-sm">
          {order.items.map((item, index) => (
            <OrderItem key={item.id || index} item={item} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md pt-space-xs">
          <div className="lg:col-span-8 bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-md">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-primary-fixed-dim mt-0.5"
            >
              {"location_on"}
            </span>
            <div className="space-y-1 text-body-sm font-body-sm">
              <div className="flex items-center gap-space-sm">
                <span className="font-headline-md text-headline-md text-on-surface text-[15px] font-semibold">
                  {order.receiver_name}
                </span>
                <span className="font-label-code-sm text-label-code-sm text-primary bg-primary-container/10 px-2 py-0.5 rounded-DEFAULT">
                  {order.phone}
                </span>
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                {order.address}
              </p>
              <p className="text-outline text-[11px] font-label-code-sm pt-1">
                {"PHƯƠNG THỨC: THANH TOÁN KHI NHẬN HÀNG"}
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container p-space-md rounded-lg flex flex-col justify-between space-y-space-sm">
            <div className="space-y-1 font-body-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>{"Tạm tính linh kiện:"}</span>
                <span className="font-label-code-sm text-label-code-sm text-on-surface">
                  {money(order.total_amount)}
                </span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>{"Phí ship hỏa tốc & bảo hiểm:"}</span>
                <span className="font-label-code-sm text-label-code-sm text-tertiary-fixed">
                  {"Miễn phí"}
                </span>
              </div>
            </div>
            <div className="pt-space-xs">
              <span className="block text-body-sm text-on-surface-variant">
                {"Tổng thanh toán:"}
              </span>
              <span className="font-headline-lg text-headline-lg text-primary-container font-bold tracking-tight">
                {money(order.total_amount)}
              </span>
            </div>
            <div className="flex gap-space-xs pt-1">
              <button
                className="flex-1 bg-surface-container-high hover:bg-surface-bright text-on-surface px-space-sm py-space-xs rounded-DEFAULT font-label-code-sm text-label-code-sm uppercase font-semibold transition-colors flex items-center justify-center gap-1"
                onClick={() => setDetail(true)}
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px]"
                >
                  {"receipt_long"}
                </span>
                {" Chi tiết HĐ "}
              </button>
              <button
                className="bg-primary-container hover:bg-primary-fixed-dim text-on-primary-container px-space-md py-space-xs rounded-DEFAULT font-label-code-sm text-label-code-sm uppercase font-bold transition-colors flex items-center justify-center gap-1 shadow-sm"
                onClick={buyAgain}
                disabled={busy}
              >
                <Symbol name="replay" className="text-[16px]" />
                {busy ? "Đang thêm…" : "Mua lại"}
              </button>
            </div>
          </div>
        </div>
        <ErrorMessage message={error} />
        {detail && (
          <Modal
            title={"Chi tiết đơn #" + order.id}
            onClose={() => setDetail(false)}
          >
            <div className="modal-body">
              <OrderDetail order={order} />
            </div>
          </Modal>
        )}
      </div>
    </article>
  );
}
