import { Link } from "react-router-dom";
import { categoryCode, categoryIcons } from "../utils/productVisuals";

export default function CategoryCard({ category }) {
  return (
    <Link
      className="flex flex-col items-center justify-center p-space-sm bg-surface-container hover:bg-surface-container-high transition-all rounded-DEFAULT group text-center hover:shadow-[0_0_12px_rgba(0,240,255,0.15)] category-card"
      to={`/products?categoryId=${category.id}`}
    >
      <span
        aria-hidden="true"
        className="material-symbols-outlined text-primary-fixed group-hover:scale-110 transition-transform mb-1 text-[26px]"
      >
        {categoryIcons[categoryCode(category.name)]}
      </span>
      <span className="font-label-code-md text-label-code-md text-on-surface font-semibold">
        {category.name}
      </span>
      <span className="font-label-code-sm text-label-code-sm text-outline">
        {categoryCode(category.name)}
      </span>
    </Link>
  );
}
