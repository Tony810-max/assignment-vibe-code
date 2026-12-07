import { money } from "../../utils/format";
import ProductImage from "../ProductImage";
export default function OrderItem({ item }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container/40 p-space-sm rounded-DEFAULT">
      <div className="flex items-center gap-space-md min-w-0">
        <ProductImage
          product={item}
          className="w-16 h-16 object-cover rounded-DEFAULT bg-surface-container-highest shrink-0"
        />
        <div className="min-w-0 space-y-0.5">
          <span className="inline-block px-1.5 py-0.5 text-[10px] font-label-code-sm bg-surface-container-highest text-primary-fixed-dim rounded-DEFAULT uppercase">
            LINH KIỆN
          </span>
          <h2
            className="font-headline-md text-headline-md text-on-surface font-semibold truncate text-[16px]"
            title={item.product_name}
          >
            {item.product_name}
          </h2>
          <p className="font-label-code-sm text-label-code-sm text-on-surface-variant">
            Mã SP: {item.product_id || "Ngừng kinh doanh"}
          </p>
        </div>
      </div>
      <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 font-label-code-md text-label-code-md">
        <span className="text-outline text-body-sm">
          Số lượng: ×{item.quantity}
        </span>
        <span className="text-primary font-bold">
          {money(item.price * item.quantity)}
        </span>
      </div>
    </div>
  );
}
