import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import OrderCard from "../components/orders/OrderCard";
import StatusFilters from "../components/StatusFilters";
import { ApiFeedback, SuccessMessage } from "../components/Feedback";
export default function MyOrders() {
  const result = useApi("/orders/my");
  const location = useLocation();
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const filtered = (result.data || []).filter(
    (o) =>
      (!status || o.status === status) &&
      [o.id, ...o.items.map((i) => i.product_name)]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-20 right-10 w-80 h-80 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="w-full px-gutter py-space-lg max-w-7xl mx-auto space-y-space-lg">
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-sm">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-space-xs text-primary-fixed-dim">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  {"terminal"}
                </span>
                <span className="font-label-code-sm text-label-code-sm tracking-wider uppercase font-semibold">
                  {"CUSTOMER_LOG // ORDER_HISTORY"}
                </span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">
                {" Đơn hàng của tôi "}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                {
                  " Theo dõi hành trình lắp ráp, xác thực phần cứng và tiến trình vận chuyển kiện hàng máy tính của bạn theo thời gian thực. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm bg-surface-container p-space-sm rounded-lg shadow-sm">
              <div className="px-space-md py-space-xs text-center">
                <span className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase">
                  {"Tổng đơn hàng"}
                </span>
                <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
                  {(result.data?.length || 0) + " ĐƠN"}
                </span>
              </div>
              <div className="w-px h-8 bg-surface-container-high"></div>
              <div className="px-space-md py-space-xs text-center">
                <span className="block font-label-code-sm text-label-code-sm text-on-surface-variant uppercase">
                  {"Đang vận chuyển"}
                </span>
                <span className="font-label-code-lg text-label-code-lg text-secondary-fixed font-bold">
                  {(result.data?.filter((o) => o.status === "shipping")
                    .length || 0) + " KIỆN"}
                </span>
              </div>
            </div>
          </section>
          <section className="bg-surface-container-lowest p-space-md rounded-xl shadow-md space-y-space-md">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
              <div
                className="flex items-center gap-space-xs overflow-x-auto pb-space-xs lg:pb-0 scrollbar-none"
                id="order-filter-group"
              >
                <StatusFilters
                  orders={result.data || []}
                  value={status}
                  onChange={setStatus}
                />
              </div>
              <div className="relative w-full lg:w-72">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-outline text-[18px]"
                >
                  {"search"}
                </span>
                <input
                  className="w-full bg-surface-container-low text-on-surface placeholder:text-outline pl-9 pr-space-md py-space-xs text-body-sm font-body-sm rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container transition-all"
                  id="order-search-input"
                  placeholder="Mã đơn hàng, tên linh kiện..."
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Tìm kiếm đơn hàng của tôi"
                />
              </div>
            </div>
          </section>
          <section className="space-y-space-md" id="orders-list">
            <SuccessMessage message={location.state?.message} />
            <ApiFeedback
              result={result}
              empty={!filtered.length ? "Bạn chưa có đơn hàng phù hợp." : ""}
            />
            {filtered.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </section>
          <section className="bg-surface-container-low p-space-md rounded-lg flex flex-col sm:flex-row items-center justify-between gap-space-sm font-label-code-sm text-label-code-sm text-on-surface-variant">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-primary-fixed-dim text-[16px]"
              >
                {"verified_user"}
              </span>
              <span>
                {
                  "100% Linh kiện chính hãng • Bảo hành điện tử theo Serial / Service Tag máy"
                }
              </span>
            </div>
            <div className="flex items-center gap-space-md">
              <span>
                {"Hỗ trợ kỹ thuật: "}
                <strong className="text-primary font-bold">
                  {"1900-8888-PC"}
                </strong>
              </span>
              <span className="hidden md:inline text-outline">{"•"}</span>
              <a
                className="text-primary hover:underline flex items-center gap-1"
                href="#"
              >
                {" Chính sách bảo hành "}
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[14px]"
                >
                  {"open_in_new"}
                </span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
