import { Link } from "react-router-dom";

export default function SystemTicker() {
  return (
    <div className="w-full bg-surface-container-lowest px-gutter py-space-xs text-on-surface-variant flex items-center justify-between text-label-code-sm font-label-code-sm border-b border-outline-variant/30">
      <div className="flex items-center gap-space-md">
        <span className="inline-flex items-center gap-1.5 text-primary-fixed">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          {" SYSTEM PROTOCOL: READY "}
        </span>
        <span className="hidden md:inline text-outline">{"|"}</span>
        <span className="hidden md:inline text-on-surface">
          {
            "KHO HÀNG HÀ NỘI & TP.HCM: HƠN 4.500+ MÃ LINH KIỆN NHẬP KHẨU CHÍNH HÃNG"
          }
        </span>
      </div>
      <div className="flex items-center gap-space-md text-outline">
        <span className="hidden sm:inline">
          {"RTX 4090 / i9-14900KS IN STOCK"}
        </span>
        <span className="text-tertiary-fixed font-bold">
          {"VIP CODE: TECHPC2025"}
        </span>
      </div>
    </div>
  );
}
