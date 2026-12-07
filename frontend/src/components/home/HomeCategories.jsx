import CategoryCard from "../CategoryCard";
import { ApiFeedback } from "../Feedback";

export default function HomeCategories({ categories }) {
  return (
    <section className="w-full bg-surface-container-low py-space-md px-gutter border-y border-outline-variant/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-space-sm">
          <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-primary uppercase tracking-wider font-bold">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"grid_view"}
            </span>
            <span>{"Danh Mục Phần Cứng Chuẩn Kỹ Thuật"}</span>
          </div>
          <span className="font-label-code-sm text-label-code-sm text-outline hidden sm:inline">
            {(categories.data?.length || 0) + " CATEGORIES ONLINE"}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-space-xs">
          {categories.data?.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
      <ApiFeedback result={categories} />
    </section>
  );
}
