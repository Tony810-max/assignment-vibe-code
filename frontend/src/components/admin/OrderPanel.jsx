import { useState } from "react";
import { useApi } from "../../hooks/useApi";
import { api } from "../../services/api";
import { money, statuses, nextStatuses } from "../../utils/format";
import ProductImage from "../ProductImage";
import { ApiFeedback, ErrorMessage, SuccessMessage } from "../Feedback";
export default function OrderPanel({ id, onUpdated }) {
  const result = useApi("/admin/orders/" + id);
  const order = result.data;
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");
  async function update() {
    if (!status || busy) return;
    if (
      status === "cancelled" &&
      !window.confirm("Hủy đơn hàng và hoàn lại tồn kho?")
    )
      return;
    setBusy(true);
    setActionError("");
    setSuccess("");
    try {
      await api("/admin/orders/" + id + "/status", {
        method: "PATCH",
        body: { status },
      });
      setStatus("");
      setSuccess("Đã cập nhật trạng thái.");
      result.reload();
      onUpdated();
    } catch (err) {
      setActionError(err.message);
      result.reload();
    } finally {
      setBusy(false);
    }
  }
  if (!order || result.loading)
    return (
      <div className="xl:col-span-5">
        <ApiFeedback result={result} />
      </div>
    );
  return (
    <div
      className="xl:col-span-5 flex flex-col bg-surface-container-low rounded-DEFAULT overflow-hidden shadow-xl"
      id="orderDetailPanel"
    >
      <div className="p-space-md bg-surface-container flex items-center justify-between">
        <div className="flex items-center gap-space-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></div>
          <div>
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Chi tiết đơn hàng đang chọn"}
            </span>
            <h2
              className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight"
              id="detailOrderId"
            >
              {"#ORD-" + order.id}
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-code-sm text-label-code-sm px-2 py-1 bg-surface-container-high text-on-surface-variant rounded-DEFAULT">
            {"COD SHIPMENT"}
          </span>
        </div>
      </div>
      <div className="p-space-md flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-xs bg-surface-container p-space-md rounded-DEFAULT">
          <div className="flex items-center justify-between pb-space-xs">
            <span className="font-label-code-sm text-label-code-sm text-primary-fixed uppercase tracking-wider flex items-center gap-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[15px]"
              >
                {"person_pin"}
              </span>
              {" Thông tin nhận hàng (COD) "}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-tertiary-fixed flex items-center gap-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[13px]"
              >
                {"verified"}
              </span>
              {" Thanh toán COD "}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-space-sm pt-1">
            <div>
              <span className="font-label-code-sm text-label-code-sm text-outline block">
                {"Người nhận"}
              </span>
              <span
                className="font-body-md text-body-md text-on-surface font-semibold"
                id="detailCustomerName"
              >
                {order.receiver_name}
              </span>
            </div>
            <div>
              <span className="font-label-code-sm text-label-code-sm text-outline block">
                {"Số điện thoại"}
              </span>
              <span
                className="font-label-code-md text-label-code-md text-primary font-bold"
                id="detailCustomerPhone"
              >
                {order.phone}
              </span>
            </div>
          </div>
          <div className="pt-2">
            <span className="font-label-code-sm text-label-code-sm text-outline block">
              {"Địa chỉ giao hàng COD"}
            </span>
            <p
              className="font-body-md text-body-md text-on-surface mt-0.5 leading-relaxed"
              id="detailCustomerAddress"
            >
              {order.address}
            </p>
          </div>
          <div className="pt-2 flex items-center gap-space-xs text-outline-variant font-label-code-sm text-label-code-sm">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[14px]"
            >
              {"local_shipping"}
            </span>
            <span className="text-on-surface-variant">{"Ghi chú giao:"}</span>
            <span className="text-outline">{"COD"}</span>
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center justify-between">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider flex items-center gap-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[15px]"
              >
                {"memory"}
              </span>
              {" Danh mục linh kiện ("}
              <span id="detailItemsCount">{order.items.length}</span>
              {" món) "}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"COD"}
            </span>
          </div>
          <div className="bg-surface-container rounded-DEFAULT overflow-hidden">
            <div className="divide-y-0" id="detailItemsList">
              {order.items.map((item, index) => (
                <div
                  className="p-space-sm flex items-center justify-between gap-space-sm"
                  key={item.id || index}
                >
                  <div className="flex gap-space-sm min-w-0">
                    <ProductImage
                      product={item}
                      className="w-12 h-12 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-body-sm">
                        {item.product_name}
                      </p>
                      <p className="text-outline text-label-code-sm">
                        SP-{item.product_id || "—"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right font-label-code-sm">
                    <p>{money(item.price)}</p>
                    <p className="text-primary-fixed">
                      ×{item.quantity} = {money(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 p-space-md bg-surface-container rounded-DEFAULT">
          <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
            <span>{"Tổng tiền linh kiện:"}</span>
            <span className="font-label-code-md text-label-code-md text-on-surface">
              {money(order.total_amount)}
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
            <span>{"Phí vận chuyển COD bảo hiểm:"}</span>
            <span className="font-label-code-md text-label-code-md text-tertiary">
              {"0₫ (Miễn phí)"}
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
            <span>{"Chiết khấu Voucher TechPC:"}</span>
            <span className="font-label-code-md text-label-code-md text-outline">
              {"0₫"}
            </span>
          </div>
          <div className="pt-2 mt-1 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-code-sm text-label-code-sm uppercase tracking-wider text-outline">
                {"Tổng Thanh Toán COD:"}
              </span>
              <span className="font-label-code-sm text-label-code-sm text-primary-fixed-dim">
                {"Thu tiền mặt khi nhận hàng"}
              </span>
            </div>
            <span
              className="font-headline-md text-headline-md text-primary font-bold"
              id="detailGrandTotal"
            >
              {money(order.total_amount)}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-space-sm p-space-md bg-surface-container rounded-DEFAULT">
          <div className="flex items-center justify-between">
            <span className="font-label-code-sm text-label-code-sm text-primary uppercase font-bold tracking-wider flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"tune"}
              </span>
              {" Cập nhật trạng thái đơn hàng "}
            </span>
            <span
              className="font-label-code-sm text-label-code-sm px-2 py-0.5 bg-surface-container-high rounded-DEFAULT text-on-surface-variant"
              id="statusTransitionIndicator"
            >
              {statuses[order.status]}
            </span>
          </div>
          <div className="relative w-full">
            <select
              className="w-full bg-surface-container-lowest border-0 text-on-surface font-label-code-md text-label-code-md px-space-md py-2.5 rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container cursor-pointer"
              id="orderStatusSelector"
              aria-label="Trạng thái mới"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={busy || !nextStatuses[order.status].length}
            >
              <option value="">Chọn trạng thái</option>
              {nextStatuses[order.status].map((s) => (
                <option key={s} value={s}>
                  {statuses[s]}
                </option>
              ))}
            </select>
          </div>
          <div
            className="p-space-sm bg-surface-container-lowest rounded-DEFAULT flex items-start gap-space-xs"
            id="ruleBanner"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-outline text-[18px] flex-shrink-0 mt-0.5"
            >
              {"policy"}
            </span>
            <div className="flex flex-col gap-0.5 font-label-code-sm text-label-code-sm">
              <span className="text-on-surface font-bold">
                {"Quy tắc nghiệp vụ kho & đơn hàng:"}
              </span>
              <p className="text-on-surface-variant leading-relaxed">
                {" • Khi hủy đơn ("}
                <span className="text-error font-semibold">{"cancelled"}</span>
                {
                  "), hệ thống sẽ tự động hoàn kho 1 lần đúng số lượng linh kiện trong đơn."
                }
                <br />
                {" • "}
                <span className="text-error font-semibold">
                  {"Tuyệt đối không thể hủy đơn"}
                </span>
                {" khi trạng thái đã hoàn tất ("}
                <span className="text-tertiary font-semibold">
                  {"delivered"}
                </span>
                {"). "}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-space-sm pt-1">
            <button
              className="px-space-md py-2 bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-code-sm text-label-code-sm rounded-DEFAULT transition-colors"
              id="resetStatusBtn"
              onClick={() => setStatus("")}
            >
              {" Hoàn tác "}
            </button>
            <button
              className="px-space-lg py-2 bg-primary-container text-on-primary-fixed font-label-code-sm text-label-code-sm font-bold uppercase rounded-DEFAULT hover:bg-tertiary-container hover:shadow-lg transition-all active:translate-y-px flex items-center gap-1.5"
              id="saveStatusBtn"
              onClick={update}
              disabled={busy || !status}
              aria-label="Cập nhật trạng thái"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"check_circle"}
              </span>
              <span>{"Lưu cập nhật"}</span>
            </button>
          </div>
          <ErrorMessage message={actionError} />
          <SuccessMessage message={success} />
          {!nextStatuses[order.status].length && (
            <p className="text-body-sm text-outline">
              Đơn hàng đã kết thúc, không thể đổi trạng thái.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
