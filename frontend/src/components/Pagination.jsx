import Symbol from "./Symbol";
export default function Pagination({ page, total, pageSize = 9, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const button =
    "px-space-sm py-space-xs rounded-DEFAULT font-label-code-sm text-label-code-sm bg-surface-container-high text-on-surface-variant hover:text-primary disabled:opacity-40";
  return (
    <nav
      className="flex flex-wrap items-center gap-space-xs"
      aria-label="Phân trang"
    >
      <button
        type="button"
        className={button}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Trang trước"
      >
        <Symbol name="chevron_left" className="text-[16px]" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1)
        .filter((p) => p === 1 || p === pages || Math.abs(p - page) <= 1)
        .map((p) => (
          <button
            key={p}
            type="button"
            className={
              button +
              (p === page ? " !bg-primary-container !text-on-primary" : "")
            }
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}
      <button
        type="button"
        className={button}
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        aria-label="Trang tiếp"
      >
        <Symbol name="chevron_right" className="text-[16px]" />
      </button>
      <span className="font-label-code-sm text-label-code-sm text-outline">
        {total ? (page - 1) * pageSize + 1 : 0}–
        {Math.min(page * pageSize, total)} / {total}
      </span>
    </nav>
  );
}
