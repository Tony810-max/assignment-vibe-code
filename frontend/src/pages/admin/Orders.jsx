import { useState } from "react";
import { useApi } from "../../hooks/useApi";
import { exportOrders } from "../../utils/export";
import OrderRow from "../../components/admin/OrderRow";
import OrderPanel from "../../components/admin/OrderPanel";
import StatusFilters from "../../components/StatusFilters";
import Pagination from "../../components/Pagination";
import { ApiFeedback, EmptyState } from "../../components/Feedback";
export default function Orders() {
  const result = useApi("/admin/orders");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const filtered = (result.data || []).filter(
    (o) =>
      (!status || o.status === status) &&
      [o.id, o.receiver_name, o.phone, o.address]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const activePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / 10)),
  );
  const visible = filtered.slice((activePage - 1) * 10, activePage * 10);
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col gap-space-lg">
        <ApiFeedback
          result={result}
          empty={!filtered.length ? "Không có đơn hàng phù hợp." : ""}
        />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs text-outline font-label-code-sm text-label-code-sm uppercase tracking-wider">
              <span>{"Hệ Thống Bán Hàng"}</span>
              <span>{"/"}</span>
              <span className="text-primary-fixed-dim">
                {"Quản Lý Đơn Hàng"}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-1 flex items-center gap-space-sm">
              {" Đơn hàng hệ thống "}
              <span className="font-label-code-sm text-label-code-sm px-2 py-0.5 bg-surface-container-high text-primary-fixed rounded-DEFAULT">
                {"LIVE FEED"}
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-space-sm self-start lg:self-auto">
            <button
              className="flex items-center gap-2 px-space-md py-2 bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all"
              id="exportCsvBtn"
              onClick={() => exportOrders(filtered)}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"file_download"}
              </span>
              <span>{"Xuất Báo Cáo"}</span>
            </button>
            <button
              className="flex items-center gap-2 px-space-md py-2 bg-primary-container text-on-primary-fixed font-label-code-sm text-label-code-sm font-bold uppercase rounded-DEFAULT hover:bg-tertiary-container hover:shadow-lg transition-all active:translate-y-px"
              id="refreshOrdersBtn"
              onClick={result.reload}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"sync"}
              </span>
              <span>{"Đồng bộ (F5)"}</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-space-sm">
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Tổng đơn hàng"}
            </span>
            <span className="font-headline-md text-headline-md text-on-surface mt-1">
              {result.data?.length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-tertiary mt-0.5 flex items-center gap-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[12px]"
              >
                {"trending_up"}
              </span>
              {"DỮ LIỆU HIỆN TẠI"}
            </span>
          </div>
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Chờ duyệt (Pending)"}
            </span>
            <span
              className="font-headline-md text-headline-md text-primary-fixed mt-1"
              id="metric-pending-count"
            >
              {result.data?.filter((o) => o.status === "pending").length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-outline-variant mt-0.5">
              {"Yêu cầu xác nhận COD"}
            </span>
          </div>
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Đã xác nhận"}
            </span>
            <span className="font-headline-md text-headline-md text-secondary-fixed mt-1">
              {result.data?.filter((o) => o.status === "confirmed").length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-outline-variant mt-0.5">
              {"Sẵn sàng đóng gói"}
            </span>
          </div>
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Đang vận chuyển"}
            </span>
            <span className="font-headline-md text-headline-md text-primary-fixed-dim mt-1">
              {result.data?.filter((o) => o.status === "shipping").length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-outline-variant mt-0.5">
              {"Đơn vị: GHN / Viettel"}
            </span>
          </div>
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Hoàn tất COD"}
            </span>
            <span className="font-headline-md text-headline-md text-tertiary-fixed mt-1">
              {result.data?.filter((o) => o.status === "delivered").length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-tertiary mt-0.5">
              {"Đơn đã giao thành công"}
            </span>
          </div>
          <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"Đã hủy / Hoàn kho"}
            </span>
            <span className="font-headline-md text-headline-md text-error mt-1">
              {result.data?.filter((o) => o.status === "cancelled").length || 0}
            </span>
            <span className="font-label-code-sm text-label-code-sm text-error mt-0.5">
              {"Đã rollback tồn kho"}
            </span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm bg-surface-container-low p-space-sm rounded-DEFAULT">
          <div
            className="flex flex-wrap items-center gap-1"
            id="statusFilterGroup"
          >
            <StatusFilters
              orders={result.data || []}
              value={status}
              onChange={(value) => {
                setStatus(value);
                setPage(1);
              }}
            />
          </div>
          <div className="flex items-center gap-space-sm">
            <div className="relative w-full md:w-64">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-[16px]"
              >
                {"filter_alt"}
              </span>
              <input
                className="w-full bg-surface-container border-0 text-on-surface placeholder:text-outline text-body-sm font-body-sm pl-8 pr-3 py-1.5 rounded-DEFAULT focus:outline-none focus:bg-surface-container-high"
                id="orderSearchInput"
                placeholder="Lọc nhanh tên khách, SĐT..."
                type="text"
                aria-label="Tìm kiếm đơn hàng"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
          <div className="xl:col-span-7 flex flex-col bg-surface-container-low rounded-DEFAULT overflow-hidden shadow-sm">
            <div className="px-space-md py-space-sm bg-surface-container flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary text-[18px]"
                >
                  {"receipt_long"}
                </span>
                <span className="font-label-code-md text-label-code-md text-on-surface uppercase tracking-wider">
                  {"Danh Sách Đơn COD Gần Đây"}
                </span>
              </div>
              <span className="font-label-code-sm text-label-code-sm text-outline">
                {result.data?.length || 0}
              </span>
            </div>
            <div className="overflow-x-auto w-full">
              <table
                className="w-full text-left border-collapse"
                id="ordersTable"
              >
                <thead>
                  <tr className="bg-surface-container-lowest text-outline font-label-code-sm text-label-code-sm uppercase tracking-wider select-none">
                    <th className="py-2.5 px-space-md">{"Mã đơn"}</th>
                    <th className="py-2.5 px-space-md">{"Khách hàng & SĐT"}</th>
                    <th className="py-2.5 px-space-md">{"Địa chỉ giao COD"}</th>
                    <th className="py-2.5 px-space-md">{"Ngày tạo"}</th>
                    <th className="py-2.5 px-space-md text-right">
                      {"Tổng tiền"}
                    </th>
                    <th className="py-2.5 px-space-md text-center">
                      {"Trạng thái"}
                    </th>
                    <th className="py-2.5 px-space-md text-center">
                      {"Thao tác"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-0" id="orderTableBody">
                  {visible.map((order) => (
                    <OrderRow
                      key={order.id}
                      order={order}
                      onSelect={setSelected}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-space-md py-space-sm bg-surface-container border-t-0 font-label-code-sm text-label-code-sm text-outline">
              <div className="flex items-center gap-2">
                <span>{`Trang ${activePage} / ${Math.max(1, Math.ceil(filtered.length / 10))}`}</span>
              </div>
              <div className="flex items-center gap-1">
                <Pagination
                  page={activePage}
                  total={filtered.length}
                  pageSize={10}
                  onChange={setPage}
                />
              </div>
            </div>
          </div>
          {selected ? (
            <OrderPanel
              key={selected}
              id={selected}
              onUpdated={result.reload}
            />
          ) : (
            <div className="xl:col-span-5">
              <EmptyState>Chọn đơn hàng để xem chi tiết.</EmptyState>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
