import { money, date } from "../../utils/format";
import StatusBadge from "../StatusBadge";
export default function OrderRow({ order, onSelect }) {
  return (
    <tr
      className="order-row group bg-surface-container cursor-pointer transition-colors duration-150"
      onClick={() => onSelect(order.id)}
    >
      <td className="py-3 px-space-md whitespace-nowrap">
        <span className="font-label-code-md text-primary font-bold">
          #ORD-{order.id}
        </span>
        <span className="block text-label-code-sm text-outline">COD</span>
      </td>
      <td className="py-3 px-space-md">
        <div className="text-body-md text-on-surface">
          {order.receiver_name}
        </div>
        <div className="font-label-code-sm text-outline">{order.phone}</div>
      </td>
      <td className="py-3 px-space-md max-w-[180px]">
        <p
          className="text-body-sm text-on-surface-variant truncate"
          title={order.address}
        >
          {order.address}
        </p>
      </td>
      <td className="py-3 px-space-md whitespace-nowrap">
        <span className="font-label-code-sm text-on-surface-variant">
          {date(order.created_at)}
        </span>
      </td>
      <td className="py-3 px-space-md text-right whitespace-nowrap">
        <span className="font-label-code-md text-label-code-md text-primary font-bold">
          {money(order.total_amount)}
        </span>
      </td>
      <td className="py-3 px-space-md text-center whitespace-nowrap">
        <StatusBadge status={order.status} />
      </td>
      <td className="py-3 px-space-md text-center whitespace-nowrap">
        <button
          className="select-order-btn px-2.5 py-1 bg-surface-container-high group-hover:bg-primary-container text-on-surface-variant group-hover:text-on-primary-fixed rounded-DEFAULT font-label-code-sm text-label-code-sm transition-colors flex items-center gap-1 mx-auto"
          aria-label="Xem chi tiết"
        >
          <span>{"Xem & Sửa"}</span>
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[14px]"
          >
            {"arrow_forward"}
          </span>
        </button>
      </td>
    </tr>
  );
}
