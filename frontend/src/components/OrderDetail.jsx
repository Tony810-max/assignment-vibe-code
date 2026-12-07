import { date, money } from "../utils/format";
import StatusBadge from "./StatusBadge";
import OrderItem from "./orders/OrderItem";
export default function OrderDetail({ order }) {
  return (
    <div className="space-y-space-md">
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <h2 className="font-headline-md text-headline-md">
          Đơn hàng #{order.id}
        </h2>
        <StatusBadge status={order.status} />
      </div>
      <p className="font-label-code-sm text-label-code-sm text-outline">
        {date(order.created_at)} · Thanh toán COD
      </p>
      <div className="p-space-md rounded-DEFAULT bg-surface-container">
        <strong>{order.receiver_name}</strong>
        <p className="text-primary font-label-code-sm mt-space-xs">
          {order.phone}
        </p>
        <p className="text-body-sm text-on-surface-variant mt-space-xs">
          {order.address}
        </p>
      </div>
      <div className="space-y-space-xs">
        {order.items.map((item, index) => (
          <OrderItem key={item.id || index} item={item} />
        ))}
      </div>
      <div className="flex justify-between gap-space-md border-t border-outline-variant/40 pt-space-md">
        <span>Tổng thanh toán</span>
        <strong className="font-label-code-lg text-label-code-lg text-primary">
          {money(order.total_amount)}
        </strong>
      </div>
    </div>
  );
}
