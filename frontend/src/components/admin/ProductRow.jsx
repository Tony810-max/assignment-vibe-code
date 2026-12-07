import { money } from "../../utils/format";
import ProductImage from "../ProductImage";
import Symbol from "../Symbol";
export default function ProductRow({
  product,
  onEdit,
  onToggle,
  onHide,
  busy,
}) {
  return (
    <tr className="hover:bg-surface-container/60 transition-colors group">
      <td className="py-space-sm px-space-md">
        <div className="w-12 h-12 bg-surface-container-lowest rounded-DEFAULT overflow-hidden relative flex items-center justify-center">
          <ProductImage
            product={product}
            className="w-full h-full object-cover"
          />
        </div>
      </td>
      <td className="py-space-sm px-space-md">
        <div className="flex flex-col">
          <span className="font-body-md text-body-md text-on-surface font-semibold group-hover:text-primary-fixed-dim transition-colors">
            {product.name}
          </span>
          <span className="font-label-code-sm text-label-code-sm text-outline">
            {"SKU: SP-" + product.id}
          </span>
        </div>
      </td>
      <td className="py-space-sm px-space-md">
        <span className="font-label-code-sm text-label-code-sm px-2 py-0.5 rounded-DEFAULT bg-surface-container-high text-primary-fixed-dim border border-primary-fixed-dim/20 font-bold">
          {product.category_name}
        </span>
      </td>
      <td className="py-space-sm px-space-md text-right">
        <span className="font-label-code-md text-label-code-md text-primary font-bold">
          {money(product.price)}
        </span>
      </td>
      <td className="py-space-sm px-space-md text-center">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-DEFAULT bg-surface-container">
          <span className="font-label-code-md text-label-code-md text-on-surface">
            {product.stock}
          </span>
          <span className="font-body-sm text-[11px] text-outline">{"cái"}</span>
        </div>
      </td>
      <td className="py-space-sm px-space-md text-center">
        <span
          className={
            "status " +
            (product.is_active ? "status-delivered" : "status-cancelled")
          }
        >
          {product.is_active ? "Đang bán" : "Đã ẩn"}
        </span>
      </td>
      <td className="py-space-sm px-space-md text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-DEFAULT transition-all"
            title="Sửa sản phẩm"
            onClick={() => onEdit(product)}
            aria-label="Sửa"
            disabled={busy}
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              {"edit"}
            </span>
          </button>
          <button
            className="p-1.5 text-on-surface-variant hover:text-secondary-fixed hover:bg-surface-container rounded-DEFAULT transition-all"
            title="Ẩn/Hiện sản phẩm"
            onClick={() => onToggle(product)}
            aria-label={product.is_active ? "Ẩn" : "Hiện"}
            disabled={busy}
          >
            <Symbol
              name={product.is_active ? "visibility" : "visibility_off"}
              className="text-[18px]"
            />
          </button>
          <button
            className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-DEFAULT transition-all"
            title="Xóa mềm"
            onClick={() => onHide(product)}
            disabled={busy || !product.is_active}
            aria-label="Xóa mềm"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              {"delete_outline"}
            </span>
          </button>
        </div>
      </td>
    </tr>
  );
}
