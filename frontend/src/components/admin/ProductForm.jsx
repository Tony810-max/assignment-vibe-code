import { ErrorMessage } from "../Feedback";
export default function ProductForm({
  editing,
  categories,
  busy,
  error,
  onSave,
  onClose,
}) {
  return (
    <form
      className="p-space-lg overflow-y-auto flex flex-col gap-space-md"
      id="productForm"
      onSubmit={onSave}
    >
      <ErrorMessage message={error} />
      <input id="formProductId" type="hidden" value="" />
      <div className="flex flex-col gap-1">
        <label
          className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
          htmlFor="prodName"
        >
          {"TÊN SẢN PHẨM / MODEL LINH KIỆN "}
          <span className="text-error">{"*"}</span>
        </label>
        <input
          className="bg-surface-container-lowest text-on-surface px-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
          id="prodName"
          placeholder="VD: ASUS ROG Strix GeForce RTX 4090 OC 24GB"
          required
          type="text"
          name="name"
          defaultValue={editing.name}
          aria-label="Tên sản phẩm"
          maxLength="200"
          autoFocus
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1">
          <label
            className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
            htmlFor="prodCategory"
          >
            {"DANH MỤC PHẦN CỨNG "}
            <span className="text-error">{"*"}</span>
          </label>
          <select
            className="bg-surface-container-lowest text-on-surface px-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="prodCategory"
            required
            name="category_id"
            defaultValue={editing.category_id || ""}
            aria-label="Danh mục"
          >
            <option value="" disabled>
              Chọn danh mục
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label
            className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
            htmlFor="prodStock"
          >
            {"SỐ LƯỢNG TỒN KHO "}
            <span className="text-error">{"*"}</span>
          </label>
          <div className="relative">
            <input
              className="w-full bg-surface-container-lowest text-on-surface px-space-md py-2 font-label-code-md text-label-code-md rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
              id="prodStock"
              min="0"
              placeholder="10"
              required
              type="number"
              name="stock"
              defaultValue={editing.stock}
              aria-label="Tồn kho"
              max="2147483647"
            />
            <span className="font-label-code-sm text-label-code-sm text-outline absolute right-3 top-1/2 -translate-y-1/2">
              {"Đơn vị: Cái"}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label
          className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
          htmlFor="prodPrice"
        >
          {"GIÁ NIÊM YẾT (VNĐ) "}
          <span className="text-error">{"*"}</span>
        </label>
        <div className="relative">
          <input
            className="w-full bg-surface-container-lowest text-on-surface pl-space-md pr-12 py-2 font-label-code-md text-label-code-md rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="prodPrice"
            min="1"
            placeholder="54990000"
            required
            step="1"
            type="number"
            name="price"
            defaultValue={editing.price}
            aria-label="Giá niêm yết (đ)"
            max="999999999999"
          />
          <span className="font-label-code-sm text-label-code-sm text-primary-fixed-dim absolute right-3 top-1/2 -translate-y-1/2 font-bold">
            {"VNĐ"}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label
          className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
          htmlFor="prodImageUrl"
        >
          {"URL HÌNH ẢNH SẢN PHẨM "}
          <span className="text-error">{"*"}</span>
        </label>
        <div className="flex items-center gap-space-sm">
          <div className="relative flex-1">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-outline text-[18px]"
            >
              {"link"}
            </span>
            <input
              className="w-full bg-surface-container-lowest text-on-surface pl-9 pr-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
              id="prodImageUrl"
              placeholder="https://cdn.techpc.vn/uploads/vga-rtx-4090.webp"
              type="text"
              name="image_url"
              defaultValue={editing.image_url || ""}
              aria-label="URL ảnh"
              maxLength="2000"
            />
          </div>
          <div className="w-10 h-10 bg-surface-container-lowest rounded-DEFAULT border border-outline-variant flex items-center justify-center text-outline">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              {"image"}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label
          className="font-label-code-sm text-label-code-sm text-on-surface font-semibold"
          htmlFor="prodDesc"
        >
          {"THÔNG SỐ & MÔ TẢ CHI TIẾT"}
        </label>
        <textarea
          className="bg-surface-container-lowest text-on-surface px-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT border border-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
          id="prodDesc"
          placeholder="Nhập thông số xung nhịp Boost Clock, VRAM, chuẩn PCIe, kích thước tản nhiệt..."
          rows="3"
          name="description"
          defaultValue={editing.description || ""}
          aria-label="Mô tả"
          maxLength="10000"
        ></textarea>
      </div>
      <div className="flex items-center gap-space-sm bg-surface-container-lowest p-space-sm rounded-DEFAULT">
        <input
          className="w-4 h-4 rounded-DEFAULT bg-surface-container border border-outline text-primary-container focus:ring-primary-container"
          id="prodActive"
          type="checkbox"
          name="is_active"
          defaultChecked={!!editing.is_active}
        />
        <label
          className="font-body-sm text-body-sm text-on-surface cursor-pointer select-none"
          htmlFor="prodActive"
        >
          {
            " Cho phép kinh doanh và niêm yết công khai trên website (is_active = true) "
          }
        </label>
      </div>
      <div className="flex items-center justify-end gap-space-sm pt-space-md border-t border-outline-variant/40 mt-space-sm">
        <button
          className="px-space-md py-2 bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all"
          id="cancelModalBtn"
          type="button"
          onClick={onClose}
        >
          {" HỦY BỎ "}
        </button>
        <button
          className="px-space-lg py-2 bg-primary-container hover:bg-primary-fixed-dim text-surface-container-lowest font-label-code-md text-label-code-md font-bold uppercase tracking-wider rounded-DEFAULT shadow-md transition-all active:translate-y-0.5"
          type="submit"
          disabled={busy}
          aria-label="Lưu sản phẩm"
        >
          {busy ? "Đang lưu…" : "LƯU THAY ĐỔI"}
        </button>
      </div>
    </form>
  );
}
