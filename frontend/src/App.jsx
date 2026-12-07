import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import StoreLayout from "./components/StoreLayout";
import AdminLayout from "./components/AdminLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Dashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import Categories from "./pages/admin/Categories";
import Customers from "./pages/admin/Customers";
import Orders from "./pages/admin/Orders";

const storePages = [
  {
    path: "products",
    title: "Tất cả sản phẩm",
    description: "Khám phá linh kiện PC và Laptop.",
  },
  {
    path: "products/:id",
    title: "Chi tiết sản phẩm",
    description: "Thông tin linh kiện và lựa chọn số lượng.",
  },
  {
    path: "cart",
    title: "Giỏ hàng của bạn",
    description: "Những linh kiện cho cấu hình tiếp theo.",
  },
  {
    path: "login",
    title: "Đăng nhập",
    description: "Chào mừng bạn trở lại PC Shop.",
  },
  {
    path: "register",
    title: "Đăng ký",
    description: "Tạo tài khoản khách hàng TechPC.",
  },
  {
    path: "admin/login",
    title: "Đăng nhập quản trị",
    description: "Không gian quản trị PC Shop.",
  },
  {
    path: "checkout",
    title: "Đặt hàng",
    description: "Thông tin giao hàng và thanh toán COD.",
  },
  {
    path: "my-orders",
    title: "Đơn hàng của tôi",
    description: "Theo dõi những đơn hàng của bạn.",
  },
];

const adminPages = [
  {
    path: "categories",
    title: "Quản lý danh mục",
    description: "Tổ chức danh mục linh kiện của cửa hàng.",
  },
  {
    path: "products",
    title: "Quản lý sản phẩm",
    description: "Quản lý thông tin, giá và tồn kho sản phẩm.",
  },
  {
    path: "orders",
    title: "Quản lý đơn hàng",
    description: "Xem đơn hàng và cập nhật trạng thái giao hàng.",
  },
  {
    path: "customers",
    title: "Quản lý khách hàng",
    description: "Xem khách hàng đã đăng ký và lịch sử mua hàng.",
  },
];

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const page = [
      ...storePages,
      ...adminPages.map((item) => ({ ...item, path: `admin/${item.path}` })),
    ].find((item) => `/${item.path}` === pathname);
    document.title = `${page?.title || (pathname.startsWith("/products/") ? "Chi tiết sản phẩm" : pathname === "/admin" ? "Quản trị" : pathname === "/" ? "Linh kiện PC & Laptop" : "Không tìm thấy trang")} | TechPC`;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<StoreLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<Checkout />} />
            <Route path="my-orders" element={<MyOrders />} />
          </Route>
          <Route
            path="*"
            element={
              <NotFound
                title="Không tìm thấy trang"
                description="Hãy quay lại cửa hàng để tiếp tục khám phá."
              />
            }
          />
        </Route>
        <Route path="admin/login" element={<Login admin />} />
        <Route element={<ProtectedRoute admin />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="categories" element={<Categories />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<Orders />} />
            <Route path="customers" element={<Customers />} />
            <Route
              path="*"
              element={
                <NotFound
                  admin
                  title="Không tìm thấy trang"
                  description="Trang quản trị này không tồn tại."
                />
              }
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
