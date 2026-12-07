import { Link } from "react-router-dom";

export default function BenchmarkShowcase() {
  return (
    <section className="w-full py-space-xl px-gutter bg-surface-container-lowest border-y border-outline-variant/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        <div className="lg:col-span-5 space-y-space-sm">
          <span className="font-label-code-sm text-label-code-sm text-primary-fixed uppercase tracking-wider font-bold">
            {"BENCHMARK LAB DATA"}
          </span>
          <h3 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
            {" Hiệu Năng Thực Chiến Đo Đạc Tại Phòng Lab TechPC "}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              " Toàn bộ cấu hình máy dựng sẵn được stress-test trong 48 giờ liên tục qua Cinebench 2024, Furmark, và 3DMark Time Spy Extreme nhằm đảm bảo 0% lỗi xanh màn hình (BSOD). "
            }
          </p>
          <div className="space-y-space-xs pt-space-xs font-label-code-sm text-label-code-sm">
            <div className="flex justify-between text-on-surface">
              <span>{"Cyberpunk 2077 (4K Ray Tracing Overdrive)"}</span>
              <span className="text-primary-container font-mono font-bold">
                {"114 FPS Avg"}
              </span>
            </div>
            <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
              <div
                className="bg-primary-container h-full rounded-full"
                style={{ width: "88%" }}
              ></div>
            </div>
            <div className="flex justify-between text-on-surface pt-2">
              <span>{"Rendering Premiere Pro 4K (Render Time 10m)"}</span>
              <span className="text-tertiary-fixed font-mono font-bold">
                {"02:14 Min"}
              </span>
            </div>
            <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
              <div
                className="bg-tertiary-container h-full rounded-full"
                style={{ width: "95%" }}
              ></div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 bg-surface-container p-space-md rounded-DEFAULT space-y-space-sm shadow-xl">
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-space-xs font-label-code-sm text-label-code-sm">
            <span className="text-primary-fixed uppercase font-bold flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[16px]"
              >
                {"terminal"}
              </span>
              {" RIG CONFIG #8821: TITAN WORKSTATION "}
            </span>
            <span className="text-tertiary-fixed bg-tertiary-container/10 px-2 py-0.5 rounded-DEFAULT">
              {"TEMP STABLE: 62°C"}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-label-code-sm text-label-code-sm">
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT space-y-1">
              <span className="text-outline block">{"PROCESSOR UNIT"}</span>
              <p className="text-on-surface font-semibold">
                {"Intel Core i9-14900KS Special Edition"}
              </p>
              <span className="text-primary-fixed text-xs">
                {"24 Cores / 32 Threads @ 6.2GHz"}
              </span>
            </div>
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT space-y-1">
              <span className="text-outline block">
                {"GRAPHICS ACCELERATOR"}
              </span>
              <p className="text-on-surface font-semibold">
                {"ROG Matrix GeForce RTX 4090 24GB"}
              </p>
              <span className="text-primary-fixed text-xs">
                {"Liquid Metal Thermal Compound"}
              </span>
            </div>
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT space-y-1">
              <span className="text-outline block">{"MEMORY & CACHE"}</span>
              <p className="text-on-surface font-semibold">
                {"G.Skill Trident Z5 RGB 64GB DDR5"}
              </p>
              <span className="text-primary-fixed text-xs">
                {"7200MHz CL34 Dual Channel"}
              </span>
            </div>
            <div className="bg-surface-container-low p-space-xs rounded-DEFAULT space-y-1">
              <span className="text-outline block">{"POWER REGULATION"}</span>
              <p className="text-on-surface font-semibold">
                {"Seasonic Prime TX-1300W Titanium"}
              </p>
              <span className="text-primary-fixed text-xs">
                {"ATX 3.0 / PCIe 5.0 12VHPWR Ready"}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-space-xs font-label-code-md text-label-code-md">
            <span className="text-outline">{"TỔNG COMBO KHUYẾN MÃI:"}</span>
            <div className="flex items-baseline gap-2">
              <span className="line-through text-outline text-label-code-sm">
                {"135.000.000₫"}
              </span>
              <span className="text-headline-md font-bold text-primary-container font-mono">
                {"124.990.000₫"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
