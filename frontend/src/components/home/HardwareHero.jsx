import { Link } from "react-router-dom";

export default function HardwareHero() {
  return (
    <section className="relative w-full bg-surface-container-lowest overflow-hidden py-space-xl px-gutter">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center relative z-10">
        <div className="lg:col-span-7 space-y-space-md">
          <div className="inline-flex items-center gap-space-xs bg-surface-container-high px-space-sm py-space-xs rounded-DEFAULT text-primary-fixed border border-primary-container/30">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[16px] text-primary-fixed"
            >
              {"bolt"}
            </span>
            <span className="font-label-code-sm text-label-code-sm tracking-wider uppercase">
              {"THẾ HỆ MỚI NHẤT 2025 • ULTRA OVERCLOCK"}
            </span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
            {" Build PC Trong Mơ - "}
            <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-fixed via-primary-container to-secondary">
              {" Chuẩn Gaming & Đồ Họa "}
            </span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {" Trang bị sức mạnh hủy diệt từ vi xử lý "}
            <strong className="text-on-surface">
              {"Intel Core i9-14900K"}
            </strong>
            {" và siêu card đồ họa "}
            <strong className="text-on-surface">
              {"GeForce RTX 4090 24GB"}
            </strong>
            {
              ". Linh kiện tuyển chọn kỹ lưỡng, tối ưu nhiệt độ, bảo chứng hiệu năng đỉnh cao. "
            }
          </p>
          <div className="grid grid-cols-3 gap-space-xs py-space-xs max-w-lg font-label-code-sm text-label-code-sm">
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT">
              <span className="text-outline block">{"MAX CLOCK"}</span>
              <span className="text-primary-fixed font-bold text-label-code-md">
                {"6.0 GHz Turbo"}
              </span>
            </div>
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT">
              <span className="text-outline block">{"CUDA CORES"}</span>
              <span className="text-primary-fixed font-bold text-label-code-md">
                {"16,384 Unit"}
              </span>
            </div>
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT">
              <span className="text-outline block">{"MEMORY"}</span>
              <span className="text-tertiary-fixed font-bold text-label-code-md">
                {"GDDR6X 384-bit"}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <Link
              className="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm bg-primary-container text-surface-container-lowest font-label-code-md text-label-code-md font-bold tracking-wider uppercase rounded-DEFAULT shadow-[0_0_24px_rgba(0,240,255,0.45)] hover:bg-primary-fixed transition-all active:translate-y-0.5"
              data-path="san-pham"
              to="/products"
            >
              <span>{"Khám Phá Ngay"}</span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"arrow_forward"}
              </span>
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm bg-surface-container-high text-secondary font-label-code-md text-label-code-md tracking-wider uppercase rounded-DEFAULT border border-secondary-container/40 hover:bg-secondary-container/20 transition-all"
              data-path="san-pham"
              to="/products"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px]"
              >
                {"build_circle"}
              </span>
              <span>{"Tự Cấu Hình PC"}</span>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full aspect-square max-w-md bg-surface-container-low p-space-md rounded-lg shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-lowest via-transparent to-primary-container/10 pointer-events-none"></div>
            <img
              className="w-full h-full object-cover rounded-DEFAULT shadow-inner transition-transform duration-700 group-hover:scale-105"
              data-alt="Futuristic custom liquid cooled gaming PC workstation illuminated with precision cyan and white internal LED lighting showcasing flagship dual fan RTX 4090 GPU and transparent glass chassis on high-tech minimalist dark desk"
              src="/template-assets/48d8056faabcd753.jpg"
              alt="Futuristic custom liquid cooled gaming PC workstation illuminated with precision cyan and white internal LED lighting showcasing flagship dual fan RTX 4090 GPU and transparent glass chassis on high-tech minimalist dark desk"
            />
            <div className="absolute top-space-sm right-space-sm bg-surface-container-highest/95 backdrop-blur-md px-space-sm py-space-xs rounded-DEFAULT shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tertiary-container animate-ping"></span>
              <span className="font-label-code-sm text-label-code-sm text-tertiary-fixed uppercase font-semibold">
                {"Flagship Tier S"}
              </span>
            </div>
            <div className="absolute bottom-space-sm left-space-sm right-space-sm bg-surface-container-lowest/90 backdrop-blur-md p-space-xs rounded-DEFAULT flex items-center justify-between font-label-code-sm text-label-code-sm">
              <span className="text-on-surface">
                {"BUILD ID: "}
                <span className="text-primary-fixed font-bold">
                  {"APEX-ULTRA-Z14"}
                </span>
              </span>
              <span className="text-primary-container font-mono">
                {"118.990.000₫"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
