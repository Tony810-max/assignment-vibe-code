export default function StockBadge({ stock }) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-label-code-sm text-label-code-sm ${stock > 0 ? "text-tertiary-fixed" : "text-error"}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${stock > 0 ? "bg-tertiary-fixed" : "bg-error"}`}
      />
      {stock > 0 ? `Còn hàng (${stock})` : "Hết hàng"}
    </span>
  );
}
