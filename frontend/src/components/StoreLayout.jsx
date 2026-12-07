import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
export default function StoreLayout() {
  return (
    <>
      <Header />
      <main className="w-full pt-16 bg-background min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
