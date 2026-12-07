import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/40 mt-space-xl">
      <div className="w-full px-gutter py-space-xl grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="space-y-space-sm">
          <div className="flex items-center gap-space-sm">
            <img
              alt="TechPC Logo"
              className="h-6 w-8 object-contain"
              src="/favicon.svg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/favicon.svg";
              }}
            />
            <span className="font-label-code-md text-label-code-md text-primary font-bold">
              {"TECHPC SYSTEM"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Hệ thống phân phối linh kiện phần cứng máy tính & workstation chuyên nghiệp hàng đầu."
            }
          </p>
        </div>
        <div className="space-y-space-xs">
          <h4 className="font-label-code-md text-label-code-md text-primary uppercase font-bold tracking-wider">
            {"Danh mục"}
          </h4>
          <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
            <li>
              <Link
                className="hover:text-primary transition-colors"
                data-path="san-pham"
                to="/products"
              >
                {"Vi xử lý (CPU)"}
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-primary transition-colors"
                data-path="san-pham"
                to="/products"
              >
                {"Card màn hình (GPU)"}
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-primary transition-colors"
                data-path="san-pham"
                to="/products"
              >
                {"Bo mạch chủ (Mainboard)"}
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-primary transition-colors"
                data-path="san-pham"
                to="/products"
              >
                {"Bộ nhớ & Lưu trữ"}
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-space-xs">
          <h4 className="font-label-code-md text-label-code-md text-primary uppercase font-bold tracking-wider">
            {"Chính sách"}
          </h4>
          <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                {"Bảo hành điện tử"}
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                {"Quy chuẩn đổi trả"}
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                {"Vận chuyển hỏa tốc"}
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                {"Cam kết chính hãng"}
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-space-xs">
          <h4 className="font-label-code-md text-label-code-md text-primary uppercase font-bold tracking-wider">
            {"Hệ thống"}
          </h4>
          <div className="font-label-code-sm text-label-code-sm text-on-surface-variant space-y-1">
            <p>{"HOTLINE: 1900-8888-PC"}</p>
            <p>
              {"STATUS: "}
              <span className="text-tertiary-fixed">
                {"OPERATIONAL (99.98%)"}
              </span>
            </p>
            <p>{"REGION: VN-CENTRAL-01"}</p>
          </div>
        </div>
      </div>
      <div className="w-full px-gutter py-space-sm bg-surface-container-low border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between text-on-surface-variant font-label-code-sm text-label-code-sm">
        <p>{"© 2024 TechPC Hardware Co. All rights reserved."}</p>
        <p className="text-outline">{"TECHNICAL HARDWARE MINIMALISM ENGINE"}</p>
      </div>
    </footer>
  );
}
