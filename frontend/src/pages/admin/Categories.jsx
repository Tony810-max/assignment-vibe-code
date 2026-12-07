import { useApi } from "../../hooks/useApi";
import { ApiFeedback } from "../../components/Feedback";
import CategoryManager from "../../components/admin/CategoryManager";
export default function Categories() {
  const categories = useApi("/categories");
  const products = useApi("/admin/products");
  const linkedCount = (categories.data || []).filter((c) =>
    (products.data || []).some((p) => p.category_id === c.id),
  ).length;
  return (
    <div className="flex flex-col w-full gap-space-lg">
      <ApiFeedback result={categories} />
      <ApiFeedback result={products} />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-sm border-b border-outline-variant/30">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-label-code-sm text-label-code-sm uppercase tracking-widest text-primary-fixed-dim">
              {"MODULE // DANH MỤC"}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
            <span className="font-label-code-sm text-label-code-sm text-outline font-mono">
              {"DB_REV.2024_Q4"}
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
            {"Quản lý danh mục"}
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-2xl">
            {
              "Tổ chức các nhóm linh kiện cấp cao của cửa hàng. Danh mục còn sản phẩm liên kết thì không thể xóa."
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm overflow-x-auto py-1">
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"TỔNG DANH MỤC"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
              {categories.data?.length || 0}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[130px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"CÓ SẢN PHẨM"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-tertiary-fixed font-bold">
              {linkedCount}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"TỔNG SKU"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
              {products.data?.length || 0}
            </span>
          </div>
        </div>
      </div>
      <CategoryManager
        categories={categories.data || []}
        products={products.data || []}
        reload={() => {
          categories.reload();
          products.reload();
        }}
      />
    </div>
  );
}
