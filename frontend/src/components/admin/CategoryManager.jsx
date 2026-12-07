import { useState } from "react";
import { api } from "../../services/api";
import Modal from "../Modal";
import { ErrorMessage, SuccessMessage } from "../Feedback";
import CategoryCard from "./CategoryCard";
export default function CategoryManager({ categories, products, reload }) {
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  function open(c) {
    setError("");
    setSuccess("");
    setEditing(c);
  }
  async function save(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api(editing.id ? "/categories/" + editing.id : "/categories", {
        method: editing.id ? "PUT" : "POST",
        body: Object.fromEntries(new FormData(e.currentTarget)),
      });
      setEditing(null);
      setSuccess("Đã lưu danh mục.");
      reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove(c) {
    if (!window.confirm("Xóa danh mục “" + c.name + "”?")) return;
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      await api("/categories/" + c.id, { method: "DELETE", body: {} });
      setSuccess("Đã xóa danh mục.");
      reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className="flex flex-col gap-space-md pt-space-md border-t border-outline-variant/30"
      id="category-manager-section"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-primary text-[20px]"
            >
              {"folder_copy"}
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              {"Danh mục linh kiện hệ thống"}
            </h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Quản lý các nhóm linh kiện cấp cao. "}
            <span className="text-error font-medium">
              {
                "Quy tắc bảo vệ: Không cho phép xóa danh mục khi còn sản phẩm liên kết, kể cả sản phẩm đã ẩn."
              }
            </span>
          </p>
        </div>
        <button
          className="flex items-center gap-1.5 px-space-md py-1.5 bg-surface-container hover:bg-surface-container-high text-primary-fixed-dim font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all border border-outline-variant/50 self-start sm:self-auto"
          onClick={() => open({ name: "" })}
          aria-label="Thêm danh mục"
        >
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[16px]"
          >
            {"add_circle"}
          </span>
          <span>{"THÊM DANH MỤC MỚI"}</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-space-sm">
        {categories.map((c) => (
          <CategoryCard
            key={c.id}
            category={c}
            linked={products.filter((p) => p.category_id === c.id).length}
            {...{ open, remove, busy }}
          />
        ))}
      </div>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />
      {editing && (
        <Modal
          title={editing.id ? "Sửa danh mục" : "Thêm danh mục"}
          busy={busy}
          onClose={() => setEditing(null)}
        >
          <form className="form-stack modal-body" onSubmit={save}>
            <label>
              Tên danh mục
              <input
                name="name"
                defaultValue={editing.name}
                maxLength={100}
                required
                autoFocus
              />
            </label>
            <ErrorMessage message={error} />
            <button className="primary-button" disabled={busy}>
              Lưu danh mục
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
