import ProductCard from "../ProductCard";
import { ApiFeedback } from "../Feedback";

export default function FeaturedProducts({
  featured,
  products,
  category,
  setCategory,
  setAdded,
}) {
  return (
    <section className="w-full py-space-xl px-gutter bg-surface">
      <div className="max-w-7xl mx-auto space-y-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
          <div>
            <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-primary uppercase font-bold tracking-widest">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"verified"}
              </span>
              <span>{"HIGH PERFORMANCE HARDWARE MATRIX"}</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight mt-1">
              {" Linh Kiện Nổi Bật & Bán Chạy "}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                "Linh kiện đã kiểm tra độ tương thích 100%, bảo hành 36 tháng chính hãng."
              }
            </p>
          </div>
          <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs">
            {[
              { id: "", name: "TẤT CẢ" },
              { id: "CPU", name: "CPU" },
              { id: "VGA", name: "VGA / GPU" },
              { id: "RAM", name: "RAM" },
            ].map((item) => (
              <button
                key={item.id}
                className={
                  "px-space-sm py-space-xs rounded-DEFAULT font-label-code-sm text-label-code-sm border " +
                  (category === item.id
                    ? "bg-surface-container-high text-primary-fixed border-primary-container/40"
                    : "border-outline-variant text-on-surface-variant")
                }
                onClick={() => setCategory(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-space-md">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="home"
              onAdded={setAdded}
            />
          ))}
        </div>
      </div>
      <ApiFeedback
        result={products}
        empty={!featured.length ? "Cửa hàng đang cập nhật sản phẩm." : ""}
      />
    </section>
  );
}
