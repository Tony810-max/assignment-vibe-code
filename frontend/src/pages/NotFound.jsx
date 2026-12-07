import { Link } from "react-router-dom";
import Symbol from "../components/Symbol";
export default function NotFound({ title, description, admin = false }) {
  return (
    <section className="max-w-7xl mx-auto px-gutter py-space-xl">
      <p className="font-label-code-sm text-primary-fixed">ERROR // 404</p>
      <h1 className="font-headline-lg text-headline-lg mt-space-sm">{title}</h1>
      <p className="text-on-surface-variant mt-space-xs">{description}</p>
      <div className="bg-surface-container-low border border-outline-variant/40 rounded-DEFAULT p-space-xl text-center mt-space-lg">
        <Symbol
          name="desktop_access_disabled"
          className="text-[48px] text-outline"
        />
        <h2 className="text-headline-md font-headline-md mt-space-md">
          Đường dẫn không tồn tại
        </h2>
        <Link
          className="primary-button mt-space-lg"
          to={admin ? "/admin" : "/"}
        >
          {admin ? "Về tổng quan" : "Về trang chủ"}
          <Symbol name="arrow_forward" className="text-[18px]" />
        </Link>
      </div>
    </section>
  );
}
