import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { categoryCode } from "../utils/productVisuals";
import CartToast from "../components/CartToast";
import SystemTicker from "../components/home/SystemTicker";
import HardwareHero from "../components/home/HardwareHero";
import HomeCategories from "../components/home/HomeCategories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import BenchmarkShowcase from "../components/home/BenchmarkShowcase";
import ServiceGuarantees from "../components/home/ServiceGuarantees";
export default function Home() {
  const categories = useApi("/categories");
  const products = useApi("/products?sort=newest");
  const [category, setCategory] = useState("");
  const [added, setAdded] = useState(null);
  const featured = (products.data || [])
    .filter((p) => !category || categoryCode(p.category_name) === category)
    .slice(0, 4);
  return (
    <div className="flex flex-col w-full">
      <SystemTicker />
      <HardwareHero />
      <HomeCategories categories={categories} />
      <FeaturedProducts
        {...{ featured, products, category, setCategory, setAdded }}
      />
      <BenchmarkShowcase />
      <ServiceGuarantees />
      <CartToast product={added} onClose={() => setAdded(null)} />
    </div>
  );
}
