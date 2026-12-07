import { statuses } from "./format";
export function exportOrders(orders) {
  const escape = (value) => {
    let text = String(value ?? "");
    if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const rows = [
    [
      "Mã đơn",
      "Người nhận",
      "Số điện thoại",
      "Địa chỉ",
      "Ngày tạo",
      "Tổng tiền",
      "Trạng thái",
    ],
    ...orders.map((o) => [
      o.id,
      o.receiver_name,
      o.phone,
      o.address,
      o.created_at,
      o.total_amount,
      statuses[o.status],
    ]),
  ];
  const url = URL.createObjectURL(
    new Blob(
      ["\uFEFF" + rows.map((row) => row.map(escape).join(",")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "techpc-don-hang.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
