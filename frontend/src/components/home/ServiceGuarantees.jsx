import { Link } from "react-router-dom";

export default function ServiceGuarantees() {
  return (
    <section className="w-full py-space-xl px-gutter bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="p-space-lg bg-surface-container-low rounded-DEFAULT flex items-start gap-space-md hover:bg-surface-container transition-colors group">
            <div className="w-12 h-12 rounded-DEFAULT bg-primary-container/10 flex items-center justify-center text-primary-fixed shrink-0 group-hover:bg-primary-container group-hover:text-surface-container-lowest transition-all">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[28px]"
              >
                {"local_shipping"}
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-md text-headline-md text-on-surface font-semibold">
                {"Miễn Phí Giao Hàng COD"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {
                  " Áp dụng toàn quốc. Khách hàng được quyền đồng kiểm ngoại quan, kiểm tra niêm phong seal trước khi thanh toán. "
                }
              </p>
            </div>
          </div>
          <div className="p-space-lg bg-surface-container-low rounded-DEFAULT flex items-start gap-space-md hover:bg-surface-container transition-colors group">
            <div className="w-12 h-12 rounded-DEFAULT bg-primary-container/10 flex items-center justify-center text-primary-fixed shrink-0 group-hover:bg-primary-container group-hover:text-surface-container-lowest transition-all">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[28px]"
              >
                {"verified_user"}
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-md text-headline-md text-on-surface font-semibold">
                {"Bảo Hành 36 Tháng"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {
                  " Cam kết 1 đổi 1 trong 30 ngày đầu nếu phát sinh lỗi từ nhà sản xuất. Hỗ trợ cho mượn linh kiện thay thế khi bảo hành. "
                }
              </p>
            </div>
          </div>
          <div className="p-space-lg bg-surface-container-low rounded-DEFAULT flex items-start gap-space-md hover:bg-surface-container transition-colors group">
            <div className="w-12 h-12 rounded-DEFAULT bg-primary-container/10 flex items-center justify-center text-primary-fixed shrink-0 group-hover:bg-primary-container group-hover:text-surface-container-lowest transition-all">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[28px]"
              >
                {"support_agent"}
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-md text-headline-md text-on-surface font-semibold">
                {"Hỗ Trợ Kỹ Thuật 24/7"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {
                  " Kỹ thuật viên chuyên nghiệp hỗ trợ cài đặt BIOS, can thiệp từ xa UltraViewer và tư vấn nâng cấp tương thích trọn đời. "
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
