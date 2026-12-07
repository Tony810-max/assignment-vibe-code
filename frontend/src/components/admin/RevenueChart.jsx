import { categoryCode } from "../../utils/productVisuals";
import Symbol from "../Symbol";

export default function RevenueChart({ products = [], inventory = [] }) {
  const groups = [
    { code: "CPU", label: "CPU", color: "primary-container", value: 0 },
    { code: "VGA", label: "VGA", color: "secondary-container", value: 0 },
    {
      code: "SSD",
      label: "STORAGE (SSD)",
      color: "tertiary-container",
      value: 0,
    },
    { code: "OTHER", label: "KHÁC", color: "secondary", value: 0 },
  ];
  for (const product of products) {
    const current = inventory.find((item) => item.id === product.product_id);
    const code = categoryCode(current?.category_name || product.product_name);
    const group = groups.find((item) => item.code === code) || groups[3];
    group.value += Number(product.revenue);
  }
  const total = groups.reduce((sum, group) => sum + group.value, 0);
  let offset = 0;
  const shares = groups.map((group) => {
    const share = total ? (group.value / total) * 100 : 0;
    const item = { ...group, share, offset };
    offset += share;
    return item;
  });
  return (
    <>
      <div className="bg-surface-container-low rounded-DEFAULT p-space-md flex flex-col">
        <div className="flex items-center justify-between pb-space-sm">
          <div className="flex items-center gap-space-xs">
            <Symbol name="pie_chart" className="text-secondary text-[20px]" />
            <span className="font-headline-md text-headline-md text-on-surface text-base">
              Cơ Cấu Doanh Thu
            </span>
          </div>
          <span
            className="font-label-code-sm text-label-code-sm text-outline"
            title="Doanh thu của top 5 linh kiện đã giao"
          >
            TOP 5 SHARE
          </span>
        </div>
        <div className="flex items-center justify-center py-space-md">
          <svg
            className="w-40 h-40 transform -rotate-90"
            viewBox="0 0 36 36"
            role="img"
            aria-label="Tỷ trọng doanh thu top 5 linh kiện đã giao theo danh mục"
          >
            <circle
              className="text-surface-container-highest"
              cx="18"
              cy="18"
              fill="none"
              r="15.915"
              stroke="currentColor"
              strokeWidth="3"
            />
            {shares.map((group) => (
              <circle
                key={group.code}
                cx="18"
                cy="18"
                fill="none"
                r="15.915"
                stroke={`var(--color-${group.color})`}
                strokeDasharray={`${group.share}, 100`}
                strokeDashoffset={-group.offset}
                strokeWidth="3.5"
              />
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-space-xs font-label-code-sm text-label-code-sm pt-space-xs">
          {shares.map((group) => (
            <div
              className="flex items-center gap-2 p-1.5 bg-surface-container rounded-DEFAULT"
              key={group.code}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: `var(--color-${group.color})` }}
              />
              <div className="flex flex-col">
                <span className="text-outline text-[10px]">{group.label}</span>
                <span className="text-on-surface font-bold">
                  {group.share.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-surface-container-low rounded-DEFAULT p-space-md flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-space-xs">
            <span className="font-label-code-sm text-label-code-sm text-tertiary-fixed uppercase font-semibold">
              TÌNH TRẠNG KHO BÃI
            </span>
            <Symbol
              name="inventory_2"
              className="text-tertiary-fixed text-[18px]"
            />
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            {inventory.length} mã linh kiện, tổng tồn kho{" "}
            {inventory.reduce((sum, product) => sum + product.stock, 0)} sản
            phẩm. {inventory.filter((product) => product.stock < 5).length} mã
            cần kiểm tra tồn kho thấp.
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between font-label-code-sm text-label-code-sm">
          <span className="text-outline">CẬP NHẬT GẦN NHẤT</span>
          <span className="text-primary font-bold">DỮ LIỆU HIỆN TẠI</span>
        </div>
      </div>
    </>
  );
}
