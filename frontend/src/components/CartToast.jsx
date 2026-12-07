import { useEffect } from "react";
import { Link } from "react-router-dom";
import { money } from "../utils/format";
import Symbol from "./Symbol";
export default function CartToast({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [product, onClose]);
  if (!product) return null;
  return (
    <div
      role="status"
      className="fixed bottom-space-lg right-space-lg max-w-[calc(100vw-3rem)] z-50 bg-surface-container-high border border-primary-container/40 shadow-xl rounded-DEFAULT p-space-md flex gap-space-sm"
    >
      <Symbol name="check_circle" className="text-tertiary-fixed" />
      <div>
        <strong className="font-label-code-sm text-label-code-sm text-primary">
          Đã thêm vào giỏ hàng
        </strong>
        <p className="text-body-sm">{product.name}</p>
        <p className="font-label-code-md text-label-code-md text-primary-fixed">
          {money(product.price)}
        </p>
        <Link to="/cart" className="text-body-sm underline">
          Xem giỏ hàng
        </Link>
      </div>
      <button type="button" onClick={onClose} aria-label="Đóng thông báo">
        <Symbol name="close" className="text-[16px]" />
      </button>
    </div>
  );
}
