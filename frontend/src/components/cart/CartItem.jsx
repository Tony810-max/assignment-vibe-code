import { Link } from "react-router-dom";
import { money } from "../../utils/format";
import ProductImage from "../ProductImage";
import Symbol from "../Symbol";

export default function CartItem({ item, update, remove }) {
  return (
    <article className="cart-item bg-surface-container p-space-md rounded-DEFAULT flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md hover:bg-surface-container-high transition-colors group">
      <div className="flex items-center gap-space-md flex-1 min-w-0 w-full">
        <Link
          to={`/products/${item.id}`}
          className="w-16 h-16 sm:w-20 sm:h-20 bg-surface-container-lowest rounded-DEFAULT overflow-hidden shrink-0 flex items-center justify-center p-1"
        >
          <ProductImage
            product={item}
            className="w-full h-full object-cover rounded-DEFAULT"
          />
        </Link>
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-space-xs">
            <span className="bg-surface-container-lowest text-primary font-label-code-sm text-label-code-sm px-1.5 py-0.5 rounded-DEFAULT font-bold">
              {item.category_name || "Linh kiện"}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-outline">
              SP-{item.id}
            </span>
          </div>
          <h2
            className="font-body-md text-body-md text-on-surface font-semibold truncate hover:text-primary transition-colors"
            title={item.name}
          >
            <Link to={`/products/${item.id}`}>{item.name}</Link>
          </h2>
          <p className="font-label-code-sm text-label-code-sm text-on-surface-variant truncate">
            {item.description}
          </p>
          <p
            className={`text-body-sm ${item.unavailable || item.overStock ? "text-error" : "text-tertiary-fixed"}`}
          >
            {item.checking
              ? "Đang kiểm tra giá và tồn kho từ hệ thống…"
              : item.unavailable
                ? "Linh kiện ngừng bán. Vui lòng xóa khỏi giỏ."
                : `Còn ${item.stock} sản phẩm${item.overStock ? " — hãy giảm số lượng." : ""}`}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between md:justify-end gap-space-sm w-full md:w-auto shrink-0 pt-space-xs md:pt-0">
        <div className="flex flex-col text-left md:text-right">
          <span className="font-label-code-sm text-label-code-sm text-outline">
            ĐƠN GIÁ
          </span>
          <span className="font-label-code-md text-label-code-md text-on-surface font-medium">
            {money(item.price)}
          </span>
        </div>
        <div className="flex items-center bg-surface-container-lowest rounded-DEFAULT p-0.5">
          <button
            type="button"
            className="w-7 h-7 text-on-surface hover:text-primary"
            aria-label={`Giảm số lượng ${item.name}`}
            disabled={item.quantity <= 1}
            onClick={() => update(item.id, item.quantity - 1)}
          >
            −
          </button>
          <input
            type="number"
            className="w-10 bg-transparent text-center font-label-code-md text-label-code-md font-bold text-primary"
            aria-label={`Số lượng ${item.name}`}
            min="1"
            max="9999"
            value={item.quantity}
            onChange={(e) => update(item.id, Number(e.target.value))}
          />
          <button
            type="button"
            className="w-7 h-7 text-on-surface hover:text-primary"
            aria-label={`Tăng số lượng ${item.name}`}
            disabled={
              item.unavailable ||
              item.quantity >= item.stock ||
              item.quantity >= 9999
            }
            onClick={() => update(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
        <div className="flex flex-col text-right min-w-[100px]">
          <span className="font-label-code-sm text-label-code-sm text-outline">
            THÀNH TIỀN
          </span>
          <span className="font-label-code-md text-label-code-md text-primary font-bold">
            {money(item.price * item.quantity)}
          </span>
        </div>
        <button
          type="button"
          aria-label="Xóa"
          title="Xóa linh kiện này"
          className="p-space-xs text-outline hover:text-error hover:bg-surface-container-lowest rounded-DEFAULT transition-colors"
          onClick={() => remove(item.id)}
        >
          <Symbol name="delete" className="text-[18px]" />
        </button>
      </div>
    </article>
  );
}
