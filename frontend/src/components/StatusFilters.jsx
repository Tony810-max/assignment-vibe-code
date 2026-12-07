import { statuses } from "../utils/format";
export default function StatusFilters({ orders, value, onChange }) {
  return (
    <div
      className="flex items-center gap-space-xs overflow-x-auto max-w-full"
      role="group"
      aria-label="Lọc trạng thái"
    >
      {[["", "Tất cả"], ...Object.entries(statuses)].map(([key, label]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`px-space-md py-space-xs rounded-DEFAULT font-label-code-sm text-label-code-sm font-semibold uppercase transition-all whitespace-nowrap ${value === key ? "bg-primary-container text-on-primary-container shadow-sm" : "text-on-surface-variant bg-surface-container hover:text-on-surface hover:bg-surface-container-high"}`}
        >
          {label} (
          {key ? orders.filter((o) => o.status === key).length : orders.length})
        </button>
      ))}
    </div>
  );
}
