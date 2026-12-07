import { useState } from "react";
import { useApi } from "../../hooks/useApi";
import { ApiFeedback } from "../../components/Feedback";
import Pagination from "../../components/Pagination";
import { date, money } from "../../utils/format";
export default function Customers() {
  const result = useApi("/admin/customers");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const customers = result.data || [];
  const filtered = customers.filter((c) =>
    [c.name, c.email]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const activePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / 10)),
  );
  const visible = filtered.slice((activePage - 1) * 10, activePage * 10);
  const withOrders = customers.filter(
    (c) => Number(c.total_orders) > 0,
  ).length;
  const totalSpent = customers.reduce(
    (sum, c) => sum + Number(c.total_spent || 0),
    0,
  );
  return (
    <div className="flex flex-col w-full gap-space-lg">
      <ApiFeedback
        result={result}
        empty={!filtered.length ? "Chưa có khách hàng phù hợp." : ""}
      />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-sm border-b border-outline-variant/30">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-label-code-sm text-label-code-sm uppercase tracking-widest text-primary-fixed-dim">
              {"MODULE // KHÁCH HÀNG"}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
            <span className="font-label-code-sm text-label-code-sm text-outline font-mono">
              {"DB_REV.2024_Q4"}
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
            {"Quản lý khách hàng"}
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-2xl">
            {
              "Danh sách tài khoản khách hàng đã đăng ký, kèm số đơn hàng và tổng chi tiêu đã giao thành công."
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm overflow-x-auto py-1">
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"TỔNG KHÁCH HÀNG"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
              {customers.length}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[120px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"ĐÃ MUA HÀNG"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-tertiary-fixed font-bold">
              {withOrders}
            </span>
          </div>
          <div className="bg-surface-container-low px-space-md py-space-sm rounded-DEFAULT flex flex-col min-w-[160px] shadow-sm">
            <span className="font-label-code-sm text-label-code-sm text-outline">
              {"TỔNG CHI TIÊU (ĐÃ GIAO)"}
            </span>
            <span className="font-label-code-lg text-label-code-lg text-primary font-bold">
              {money(totalSpent)}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-low p-space-md rounded-DEFAULT shadow-sm flex flex-col lg:flex-row gap-space-md justify-between items-stretch lg:items-center">
        <div className="relative min-w-[260px] flex-1 max-w-md">
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-outline text-[18px]"
          >
            {"search"}
          </span>
          <input
            className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline/70 pl-9 pr-space-md py-2 font-body-sm text-body-sm rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary-container transition-all"
            placeholder="Tìm theo tên hoặc email khách hàng..."
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            aria-label="Tìm kiếm khách hàng"
          />
        </div>
        <span className="font-label-code-sm text-label-code-sm text-outline self-center">
          {filtered.length + " khách hàng"}
        </span>
      </div>
      <div className="bg-surface-container-low rounded-DEFAULT overflow-hidden shadow-sm flex flex-col">
        <div className="px-space-md py-space-xs bg-surface-container flex items-center justify-between">
          <span className="font-label-code-sm text-label-code-sm text-on-surface-variant font-mono">
            {"BẢNG KHÁCH HÀNG (TECHPC_CORE_TABLE)"}
          </span>
          <span className="font-label-code-sm text-label-code-sm text-outline">
            {customers.length}
          </span>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest border-b-2 border-surface-container-highest">
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider w-20">
                  {"Mã"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider min-w-[260px]">
                  {"Khách hàng"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider">
                  {"Ngày đăng ký"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-center">
                  {"Số đơn"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider text-right">
                  {"Tổng chi tiêu (VNĐ)"}
                </th>
                <th className="py-space-sm px-space-md font-label-code-sm text-label-code-sm text-outline uppercase tracking-wider">
                  {"Đơn gần nhất"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {visible.map((customer) => (
                <tr key={customer.id}>
                  <td className="py-3 px-space-md whitespace-nowrap">
                    <span className="font-label-code-md text-primary font-bold">
                      {"#KH-" + customer.id}
                    </span>
                  </td>
                  <td className="py-3 px-space-md">
                    <div className="text-body-md text-on-surface">
                      {customer.name}
                    </div>
                    <div className="font-label-code-sm text-outline">
                      {customer.email}
                    </div>
                  </td>
                  <td className="py-3 px-space-md whitespace-nowrap">
                    <span className="font-label-code-sm text-on-surface-variant">
                      {date(customer.created_at)}
                    </span>
                  </td>
                  <td className="py-3 px-space-md text-center whitespace-nowrap">
                    <span className="font-label-code-md text-label-code-md text-on-surface">
                      {customer.total_orders}
                    </span>
                  </td>
                  <td className="py-3 px-space-md text-right whitespace-nowrap">
                    <span className="font-label-code-md text-label-code-md text-primary font-bold">
                      {money(customer.total_spent)}
                    </span>
                  </td>
                  <td className="py-3 px-space-md whitespace-nowrap">
                    <span className="font-label-code-sm text-on-surface-variant">
                      {customer.last_order_at
                        ? date(customer.last_order_at)
                        : "—"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-space-md py-space-sm bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <span className="font-label-code-sm text-label-code-sm text-outline">
            {filtered.length + " khách hàng"}
          </span>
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
    </div>
  );
}
