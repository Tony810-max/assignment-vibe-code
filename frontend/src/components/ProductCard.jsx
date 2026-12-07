import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../utils/format";
import { productSpecs } from "../utils/productVisuals";
import ProductImage from "./ProductImage";
import StockBadge from "./StockBadge";
import Symbol from "./Symbol";
import { ErrorMessage, SuccessMessage } from "./Feedback";
export default function ProductCard({ product, variant = "catalog", onAdded }) {
  const cart = useCart();
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  function addProduct() {
    try {
      cart.add(product, 1);
      setError("");
      setAdded(true);
      onAdded?.(product);
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <div className="min-w-0 flex flex-col">
      {variant === "home" ? (
        <article className="bg-surface-container-low rounded-DEFAULT flex flex-col justify-between group hover:bg-surface-container transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.18)] product-card">
          <div className="p-space-sm space-y-space-xs">
            <div className="relative w-full aspect-square bg-surface-container-lowest rounded-DEFAULT overflow-hidden flex items-center justify-center p-space-xs">
              <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-secondary-container/80 text-on-secondary-container text-label-code-sm font-label-code-sm rounded-DEFAULT uppercase font-bold">
                {product.category_name}
              </span>
              <Link
                to={`/products/${product.id}`}
                className="contents"
                aria-label={product.name}
              >
                <ProductImage
                  product={product}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-1 py-1 font-label-code-sm text-label-code-sm text-outline bg-surface-container-lowest/60 px-2 py-1.5 rounded-DEFAULT">
              {productSpecs(product).map((spec, index) => (
                <span className="truncate" title={spec} key={index}>
                  {spec}
                </span>
              ))}
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold group-hover:text-primary-fixed transition-colors line-clamp-1">
              <Link to={`/products/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">
              {product.description || product.category_name}
            </p>
          </div>
          <div className="p-space-sm pt-0 space-y-space-xs">
            <div className="flex items-center justify-between pt-space-xs">
              <div className="flex flex-col">
                <span className="font-label-code-sm text-label-code-sm text-outline">
                  {"GIÁ NIÊM YẾT"}
                </span>
                <span className="font-headline-md text-headline-md text-primary-container font-bold font-mono">
                  {money(product.price)}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-tertiary-container/10 text-tertiary-fixed text-label-code-sm font-label-code-sm rounded-DEFAULT">
                <StockBadge stock={product.stock} />
              </span>
            </div>
            <button
              className="w-full py-space-xs px-space-sm bg-surface-container-high hover:bg-primary-container hover:text-surface-container-lowest text-on-surface font-label-code-sm text-label-code-sm font-bold uppercase tracking-wider rounded-DEFAULT transition-all flex items-center justify-center gap-1.5 active:translate-y-0.5"
              onClick={addProduct}
              disabled={!product.stock}
              aria-label={
                product.stock ? "Thêm vào giỏ hàng " + product.name : "Hết hàng"
              }
            >
              <Symbol name="add_shopping_cart" className="text-[16px]" />
              <span>{product.stock ? "Thêm vào giỏ" : "Hết hàng"}</span>
            </button>
          </div>
        </article>
      ) : (
        <article className="product-item group flex flex-col bg-surface-container rounded-DEFAULT shadow-md overflow-hidden hover:shadow-xl hover:bg-surface-container-high transition-all product-card">
          <div className="relative bg-surface-container-lowest p-space-md flex items-center justify-center overflow-hidden aspect-[4/3]">
            <span className="absolute top-2 left-2 z-10 px-space-xs py-0.5 rounded-DEFAULT bg-surface-container-high font-label-code-sm text-label-code-sm text-primary font-bold">
              {product.category_name}
            </span>
            <span className="absolute top-2 right-2 z-10 flex items-center gap-1 px-space-xs py-0.5 rounded-DEFAULT bg-surface-container font-label-code-sm text-label-code-sm text-tertiary">
              <StockBadge stock={product.stock} />
            </span>
            <Link
              to={`/products/${product.id}`}
              className="contents"
              aria-label={product.name}
            >
              <ProductImage
                product={product}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
          </div>
          <div className="p-space-md flex-1 flex flex-col justify-between gap-space-sm">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-space-xs font-label-code-sm text-label-code-sm text-outline">
                <span>SKU: SP-{product.id}</span>
                <span>•</span>
                <span>{product.category_name}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </h3>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-label-code-sm text-label-code-sm text-on-surface-variant bg-surface-container-lowest p-space-xs rounded-DEFAULT">
                {productSpecs(product).map((spec, index) => (
                  <span className="truncate" title={spec} key={index}>
                    {spec}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-space-xs space-y-space-sm">
              <div className="flex items-baseline justify-between">
                <div className="flex flex-col">
                  <span className="font-label-code-sm text-label-code-sm text-outline ">
                    {"GIÁ NIÊM YẾT"}
                  </span>
                  <span className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
                    {money(product.price)}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 bg-error-container text-on-error-container rounded-DEFAULT font-label-code-sm text-label-code-sm font-bold">
                  {"COD"}
                </span>
              </div>
              <button
                className="add-cart-btn w-full bg-primary-container text-on-primary-container hover:bg-primary py-space-xs px-space-md rounded-DEFAULT font-label-code-sm text-label-code-sm font-bold flex items-center justify-center gap-space-xs transition-all active:translate-y-0.5"
                onClick={addProduct}
                disabled={!product.stock}
                aria-label={
                  product.stock
                    ? "Thêm vào giỏ hàng " + product.name
                    : "Hết hàng"
                }
              >
                <Symbol name="add_shopping_cart" className="text-[16px]" />
                <span>{product.stock ? "Thêm vào giỏ" : "Hết hàng"}</span>
              </button>
            </div>
          </div>
        </article>
      )}
      <ErrorMessage message={error} />
      {!onAdded && added && <SuccessMessage message="Đã thêm vào giỏ hàng" />}
    </div>
  );
}
