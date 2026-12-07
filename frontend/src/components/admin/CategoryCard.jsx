import { categoryCode, categoryIcons } from "../../utils/productVisuals";
import Symbol from "../Symbol";
export default function CategoryCard({ category, linked, open, remove, busy }) {
  return (
    <div className="bg-surface-container-low p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between gap-space-sm hover:border-primary-fixed-dim/40 transition-all border border-transparent category-record">
      <div className="flex items-center justify-between">
        <span className="font-label-code-sm text-label-code-sm px-2 py-0.5 rounded-DEFAULT bg-surface-container-highest text-primary-fixed font-bold">
          {"CAT-" + category.id}
        </span>
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-[20px] text-outline"
        >
          {categoryIcons[categoryCode(category.name)]}
        </span>
      </div>
      <div>
        <h3 className="font-body-md text-body-md font-bold text-on-surface">
          {category.name}
        </h3>
        <p className="font-label-code-sm text-label-code-sm text-outline mt-0.5">
          {linked + " Sản phẩm liên kết"}
        </p>
      </div>
      <div className="flex items-center justify-between pt-space-xs border-t border-surface-container">
        <span className="font-label-code-sm text-[10px] text-tertiary-fixed flex items-center gap-1">
          <Symbol
            name={linked ? "lock" : "check_circle"}
            className="text-[12px]"
          />
          {linked ? "Khóa xóa" : "Có thể xóa"}
        </span>
        <div className="flex items-center gap-1">
          <button
            className="text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Sửa"
            onClick={() => open(category)}
            disabled={busy}
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"edit"}
            </span>
          </button>
          <button
            className="text-on-surface-variant hover:text-error transition-colors"
            title="Xóa danh mục"
            aria-label="Xóa"
            onClick={() => remove(category)}
            disabled={busy}
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"delete"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
