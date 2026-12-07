import { Link } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
import { money, date } from "../../utils/format";
import { exportOrders } from "../../utils/export";
import StatusBadge from "../../components/StatusBadge";
import RevenueChart from "../../components/admin/RevenueChart";
import { ApiFeedback, EmptyState } from "../../components/Feedback";
export default function Dashboard() {
  const result = useApi("/admin/dashboard");
  const orders = useApi("/admin/orders");
  const products = useApi("/admin/products");
  const pending = (orders.data || []).filter((o) => o.status === "pending");
  return (
    <div className="flex flex-col w-full gap-space-lg">
      <ApiFeedback result={result} />
      <ApiFeedback result={orders} />
      <ApiFeedback result={products} />
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
        <div className="flex flex-col">
          <div className="flex items-center gap-space-xs text-primary font-label-code-sm text-label-code-sm tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
            <span>{"HỆ THỐNG QUẢN TRỊ TRUNG TÂM // SYS_V4.2"}</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-0.5">
            {"Bảng Điều Khiển Quản Trị"}
          </h1>
        </div>
        <div className="flex items-center gap-space-sm">
          <button
            className="flex items-center gap-space-xs px-space-md py-2 bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all"
            onClick={() => exportOrders(orders.data || [])}
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"file_download"}
            </span>
            <span>{"XUẤT BÁO CÁO"}</span>
          </button>
          <Link
            className="flex items-center gap-space-xs px-space-md py-2 bg-primary-container text-on-primary-fixed font-label-code-sm text-label-code-sm font-bold tracking-wider rounded-DEFAULT hover:shadow-[0_0_16px_rgba(0,240,255,0.4)] transition-all"
            to="/admin/products"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px]"
            >
              {"add_box"}
            </span>
            <span>{"NHẬP LINH KIỆN MỚI"}</span>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-all">
          <div className="flex items-center justify-between">
            <span className="font-label-code-sm text-label-code-sm text-on-surface-variant uppercase tracking-wider">
              {"TỔNG ĐƠN HÀNG"}
            </span>
            <div className="w-8 h-8 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-secondary">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"receipt_long"}
              </span>
            </div>
          </div>
          <div className="mt-space-md">
            <div className="font-label-code-lg text-2xl font-bold text-on-surface tracking-tight">
              {result.data?.total_orders || 0}
            </div>
            <div className="flex items-center gap-1.5 mt-1 font-label-code-sm text-label-code-sm text-tertiary-fixed">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"trending_up"}
              </span>
              <span>{"TẤT CẢ TRẠNG THÁI"}</span>
            </div>
          </div>
          <div className="w-full bg-surface-container-highest h-1 mt-space-md rounded-DEFAULT overflow-hidden">
            <div className="bg-secondary-container h-full w-[78%]"></div>
          </div>
        </div>
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-all stat-highlight">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="font-label-code-sm text-label-code-sm text-primary-fixed-dim uppercase tracking-wider">
                {"DOANH THU ĐÃ GIAO"}
              </span>
              <span className="text-[10px] bg-surface-container-high px-1 text-outline font-label-code-sm">
                {"DELIVERED"}
              </span>
            </div>
            <div className="w-8 h-8 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-primary-container">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"payments"}
              </span>
            </div>
          </div>
          <div className="mt-space-md">
            <div className="font-label-code-lg text-2xl font-bold text-primary-fixed tracking-tight">
              {money(result.data?.revenue)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 font-label-code-sm text-label-code-sm text-tertiary-fixed">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"verified"}
              </span>
              <span>{"100% HOÀN TẤT THANH TOÁN"}</span>
            </div>
          </div>
          <div className="w-full bg-surface-container-highest h-1 mt-space-md rounded-DEFAULT overflow-hidden">
            <div className="bg-primary-container h-full w-[92%]"></div>
          </div>
        </div>
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-all">
          <div className="flex items-center justify-between">
            <span className="font-label-code-sm text-label-code-sm text-on-surface-variant uppercase tracking-wider">
              {"CHỜ XỬ LÝ & GIAO"}
            </span>
            <div className="w-8 h-8 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-secondary-fixed">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"pending_actions"}
              </span>
            </div>
          </div>
          <div className="mt-space-md">
            <div className="font-label-code-lg text-2xl font-bold text-on-surface tracking-tight">
              {
                (orders.data || []).filter((o) =>
                  ["pending", "confirmed", "shipping"].includes(o.status),
                ).length
              }
            </div>
            <div className="flex items-center gap-1.5 mt-1 font-label-code-sm text-label-code-sm text-secondary-fixed">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"priority_high"}
              </span>
              <span>{pending.length + " ĐƠN CHỜ XÁC NHẬN"}</span>
            </div>
          </div>
          <div className="w-full bg-surface-container-highest h-1 mt-space-md rounded-DEFAULT overflow-hidden">
            <div className="bg-secondary h-full w-[42%]"></div>
          </div>
        </div>
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-all">
          <div className="flex items-center justify-between">
            <span className="font-label-code-sm text-label-code-sm text-on-surface-variant uppercase tracking-wider">
              {"TỒN KHO LINH KIỆN"}
            </span>
            <div className="w-8 h-8 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-tertiary">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"inventory"}
              </span>
            </div>
          </div>
          <div className="mt-space-md">
            <div className="font-label-code-lg text-2xl font-bold text-on-surface tracking-tight">
              {(products.data || []).reduce((s, p) => s + p.stock, 0)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 font-label-code-sm text-label-code-sm text-on-surface-variant">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"warning"}
              </span>
              <span className="text-error">
                {(products.data || []).filter((p) => p.stock < 5).length +
                  " MÃ SẮP HẾT HÀNG"}
              </span>
            </div>
          </div>
          <div className="w-full bg-surface-container-highest h-1 mt-space-md rounded-DEFAULT overflow-hidden">
            <div className="bg-tertiary-fixed h-full w-[65%]"></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-8 flex flex-col bg-surface-container-low rounded-DEFAULT p-space-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-primary-fixed-dim text-[20px]"
              >
                {"leaderboard"}
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                {"Top 5 Sản Phẩm Bán Chạy Nhất"}
              </h2>
              <span className="font-label-code-sm text-label-code-sm px-2 py-0.5 bg-surface-container-highest text-primary-fixed rounded-DEFAULT">
                {"CHỈ TÍNH ĐƠN ĐÃ GIAO"}
              </span>
            </div>
            <div className="font-label-code-sm text-label-code-sm text-outline">
              {"DỮ LIỆU HIỆN TẠI"}
            </div>
          </div>
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest text-outline font-label-code-sm text-label-code-sm uppercase">
                  <th className="py-2.5 px-3">{"HẠNG"}</th>
                  <th className="py-2.5 px-3">{"LINH KIỆN PHẦN CỨNG"}</th>
                  <th className="py-2.5 px-3">{"DANH MỤC"}</th>
                  <th className="py-2.5 px-3 text-right">{"ĐƠN GIÁ"}</th>
                  <th className="py-2.5 px-3 text-right">{"ĐÃ BÁN"}</th>
                  <th className="py-2.5 px-3 text-right">{"TỔNG DOANH THU"}</th>
                </tr>
              </thead>
              <tbody className="divide-y-0 text-body-sm font-body-sm">
                {result.data?.top_products.map((product, index) => (
                  <tr
                    className="bg-surface-container/40 hover:bg-surface-container-high transition-colors"
                    key={product.product_id || index}
                  >
                    <td className="py-3 px-3 font-label-code-md text-primary font-bold">
                      {"#0" + (index + 1)}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-space-sm">
                        <div className="w-8 h-8 rounded-DEFAULT bg-surface-container-highest flex items-center justify-center text-primary-fixed">
                          <span
                            aria-hidden="true"
                            className="material-symbols-outlined text-[18px]"
                          >
                            {"memory"}
                          </span>
                        </div>
                        <div>
                          <div className="font-body-md text-on-surface font-semibold">
                            {product.product_name}
                          </div>
                          <div className="font-label-code-sm text-outline text-[11px]">
                            {"SP-" + (product.product_id || "—")}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-label-code-sm text-label-code-sm px-2 py-0.5 bg-surface-container-highest text-secondary-fixed rounded-DEFAULT">
                        {products.data?.find((p) => p.id === product.product_id)
                          ?.category_name || "Linh kiện"}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-label-code-md text-on-surface">
                      {money(
                        Number(product.revenue) / Number(product.quantity),
                      )}
                    </td>
                    <td className="py-3 px-3 text-right font-label-code-md text-tertiary-fixed font-semibold">
                      {product.quantity + " cái"}
                    </td>
                    <td className="py-3 px-3 text-right font-label-code-md text-primary-fixed font-bold">
                      {money(product.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between pt-space-md text-on-surface-variant font-label-code-sm text-label-code-sm">
            <span>
              HIỂN THỊ {result.data?.top_products.length || 0} MÃ SẢN PHẨM HOÀN
              TẤT ĐƠN
            </span>
            <Link
              className="text-primary-fixed-dim hover:text-primary-fixed flex items-center gap-1 font-semibold"
              to="/admin/orders"
            >
              <span>{"XEM BÁO CÁO CHI TIẾT"}</span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[14px]"
              >
                {"arrow_forward"}
              </span>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <RevenueChart
            products={result.data?.top_products || []}
            inventory={products.data || []}
          />
        </div>
      </div>
      <div className="bg-surface-container-low rounded-DEFAULT p-space-md flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-error text-[22px]"
            >
              {"notification_important"}
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              {"Đơn Hàng Gần Đây Cần Duyệt Gấp"}
            </h2>
            <span className="px-2 py-0.5 rounded-DEFAULT bg-error-container text-on-error-container font-label-code-sm text-label-code-sm font-bold">
              {pending.length + " ĐANG CHỜ"}
            </span>
          </div>
          <div className="flex items-center gap-space-xs">
            <Link
              className="px-space-sm py-1 bg-surface-container-highest text-on-surface font-label-code-sm text-label-code-sm rounded-DEFAULT hover:bg-surface-bright transition-all"
              to="/admin/orders"
            >
              {"LỌC: HỎA TỐC"}
            </Link>
            <Link
              className="px-space-sm py-1 bg-surface-container text-outline hover:text-on-surface font-label-code-sm text-label-code-sm rounded-DEFAULT transition-all"
              to="/admin/orders"
            >
              {"TẤT CẢ ĐƠN CHỜ"}
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest text-outline font-label-code-sm text-label-code-sm uppercase">
                <th className="py-2.5 px-3">{"MÃ ĐƠN"}</th>
                <th className="py-2.5 px-3">{"KHÁCH HÀNG"}</th>
                <th className="py-2.5 px-3">{"CHI TIẾT LINH KIỆN ĐẶT"}</th>
                <th className="py-2.5 px-3 text-right">{"TỔNG TIỀN"}</th>
                <th className="py-2.5 px-3 text-center">{"TRẠNG THÁI"}</th>
                <th className="py-2.5 px-3 text-center">{"THỜI GIAN"}</th>
                <th className="py-2.5 px-3 text-right">{"THAO TÁC DUYỆT"}</th>
              </tr>
            </thead>
            <tbody className="divide-y-0 text-body-sm font-body-sm">
              {pending.slice(0, 5).map((order) => (
                <tr
                  className="bg-surface-container/50 hover:bg-surface-container-high transition-colors"
                  key={order.id}
                >
                  <td className="py-3 px-3 font-label-code-md text-primary font-bold">
                    <Link to="/admin/orders" className="text-primary">
                      #ORD-{order.id}
                    </Link>
                  </td>
                  <td className="py-3 px-3">
                    <span>{order.receiver_name}</span>
                    <p className="text-outline text-label-code-sm">
                      {order.phone}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-body-sm text-on-surface-variant">
                      {order.address}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-label-code-md text-on-surface font-bold">
                    {money(order.total_amount)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="py-3 px-3 text-center font-label-code-sm text-on-surface-variant">
                    {date(order.created_at)}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link to="/admin/orders" className="primary-button">
                      DUYỆT ĐƠN
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between pt-space-md text-on-surface-variant font-label-code-sm text-label-code-sm">
          <span className="text-outline">
            {"CHỈ XÁC NHẬN SAU KHI KIỂM TRA THÔNG TIN COD"}
          </span>
          <Link
            className="text-secondary-fixed hover:text-primary flex items-center gap-1"
            to="/admin/orders"
          >
            <span>{pending.length + " ĐANG CHỜ"}</span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[14px]"
            >
              {"arrow_forward"}
            </span>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex items-center gap-space-md">
          <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-primary-fixed-dim">
            <span aria-hidden="true" className="material-symbols-outlined">
              {"dns"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"DỮ LIỆU KHO HÀNG"}
            </span>
            <span className="font-label-code-md text-label-code-md text-on-surface font-semibold">
              {products.error ? "KẾT NỐI GIÁN ĐOẠN" : "DỮ LIỆU TỪ HỆ THỐNG"}
            </span>
          </div>
        </div>
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex items-center gap-space-md">
          <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-tertiary-fixed">
            <span aria-hidden="true" className="material-symbols-outlined">
              {"local_shipping"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"ĐỐI TÁC VẬN CHUYỂN"}
            </span>
            <span className="font-label-code-md text-label-code-md text-on-surface font-semibold">
              {"THANH TOÁN KHI NHẬN HÀNG"}
            </span>
          </div>
        </div>
        <div className="p-space-md bg-surface-container-low rounded-DEFAULT flex items-center gap-space-md">
          <div className="w-10 h-10 rounded-DEFAULT bg-surface-container-high flex items-center justify-center text-secondary">
            <span aria-hidden="true" className="material-symbols-outlined">
              {"security"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-code-sm text-label-code-sm text-outline uppercase">
              {"BẢO MẬT & SAO LƯU"}
            </span>
            <span className="font-label-code-md text-label-code-md text-on-surface font-semibold">
              {"PHÂN QUYỀN QUẢN TRỊ"}
            </span>
          </div>
        </div>
      </div>
      {!result.loading &&
        !result.error &&
        !result.data?.top_products.length && (
          <EmptyState>Chưa có đơn đã giao để thống kê.</EmptyState>
        )}
    </div>
  );
}
