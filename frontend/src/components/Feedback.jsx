import Symbol from "./Symbol";

export function Loading() {
  return (
    <div
      className="py-space-lg flex items-center justify-center gap-space-sm text-primary font-label-code-sm"
      aria-label="Đang tải dữ liệu"
    >
      <Symbol name="sync" className="animate-spin text-[18px]" />
      Đang tải dữ liệu…
    </div>
  );
}
export function ErrorMessage({ message, retry }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="my-space-sm p-space-md rounded-DEFAULT bg-error-container/30 border border-error/30 text-error text-body-sm flex flex-wrap gap-space-sm items-center"
    >
      <Symbol name="error" className="text-[18px]" />
      <span>{message}</span>
      {retry && (
        <button className="underline" type="button" onClick={retry}>
          Thử lại
        </button>
      )}
    </div>
  );
}
export function SuccessMessage({ message }) {
  return message ? (
    <div
      role="status"
      className="my-space-sm p-space-sm bg-tertiary-container/10 text-tertiary-fixed border border-tertiary-fixed/20 rounded-DEFAULT text-body-sm"
    >
      {message}
    </div>
  ) : null;
}
export function EmptyState({ children }) {
  return (
    <div className="empty-panel p-space-xl text-center rounded-DEFAULT bg-surface-container-low border border-outline-variant/40 text-on-surface-variant">
      <Symbol
        name="inventory_2"
        className="block text-[36px] text-outline mb-space-sm"
      />
      {children}
    </div>
  );
}
export function ApiFeedback({ result, empty = "" }) {
  return (
    <>
      <ErrorMessage message={result.error} retry={result.reload} />
      {result.loading ? (
        <Loading />
      ) : !result.error && empty ? (
        <EmptyState>{empty}</EmptyState>
      ) : null}
    </>
  );
}
