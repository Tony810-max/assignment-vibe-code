import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { useCart } from "../context/CartContext";
import { money } from "../utils/format";
import { productSpecs } from "../utils/productVisuals";
import ProductImage from "../components/ProductImage";
import StockBadge from "../components/StockBadge";
import Symbol from "../components/Symbol";
import {
  ApiFeedback,
  ErrorMessage,
  SuccessMessage,
} from "../components/Feedback";

function Detail({ product }) {
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState({ error: "", success: "" });
  function submit(event) {
    event.preventDefault();
    try {
      cart.add(product, Number(quantity));
      setFeedback({ error: "", success: "Đã thêm vào giỏ hàng." });
    } catch (err) {
      setFeedback({ error: err.message, success: "" });
    }
  }
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mt-space-lg">
      <div className="lg:col-span-6 bg-surface-container-lowest rounded-DEFAULT p-space-lg aspect-square flex items-center justify-center relative">
        <span className="absolute left-space-md top-space-md px-2 py-1 bg-secondary-container/80 text-on-secondary-container text-label-code-sm font-label-code-sm rounded-DEFAULT">
          {product.category_name}
        </span>
        <ProductImage
          product={product}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <section className="lg:col-span-6 bg-surface-container-low p-space-lg rounded-DEFAULT space-y-space-md">
        <p className="font-label-code-sm text-label-code-sm text-outline">
          SKU: SP-{product.id} // {product.category_name}
        </p>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          {product.name}
        </h1>
        <StockBadge stock={product.stock} />
        <div className="grid grid-cols-2 gap-space-xs bg-surface-container-lowest p-space-sm rounded-DEFAULT font-label-code-sm text-label-code-sm text-on-surface-variant">
          {productSpecs(product).map((spec, i) => (
            <span key={i}>{spec}</span>
          ))}
        </div>
        <div className="bg-surface-container p-space-md rounded-DEFAULT">
          <p className="text-label-code-sm font-label-code-sm text-outline">
            GIÁ NIÊM YẾT
          </p>
          <strong className="font-label-code-lg text-headline-lg text-primary-container">
            {money(product.price)}
          </strong>
        </div>
        <p className="text-body-md text-on-surface-variant whitespace-pre-line">
          {product.description || "Chưa có mô tả sản phẩm."}
        </p>
        <form className="form-stack" onSubmit={submit}>
          <label>
            Số lượng
            <input
              type="number"
              min="1"
              max={Math.min(product.stock, 9999) || 1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={!product.stock}
              required
            />
          </label>
          <button
            className="primary-button"
            type="submit"
            disabled={!product.stock}
          >
            <Symbol name="add_shopping_cart" className="text-[18px]" />
            {product.stock ? "Thêm vào giỏ hàng" : "Hết hàng"}
          </button>
        </form>
        <ErrorMessage message={feedback.error} />
        <SuccessMessage message={feedback.success} />
        {feedback.success && (
          <Link className="text-primary underline" to="/cart">
            Xem giỏ hàng →
          </Link>
        )}
        <p className="font-label-code-sm text-label-code-sm text-outline flex items-center gap-space-xs">
          <Symbol
            name="local_shipping"
            className="text-[18px] text-tertiary-fixed"
          />
          THANH TOÁN COD KHI NHẬN HÀNG
        </p>
      </section>
    </div>
  );
}
export default function ProductDetail() {
  const { id } = useParams();
  const result = useApi(`/products/${id}`);
  return (
    <div className="max-w-7xl mx-auto w-full px-gutter py-space-lg">
      <Link
        className="text-label-code-sm font-label-code-sm text-on-surface-variant hover:text-primary"
        to="/products"
      >
        ← TẤT CẢ LINH KIỆN
      </Link>
      <ApiFeedback result={result} />
      {result.data && !result.loading && !result.error && (
        <Detail key={id} product={result.data} />
      )}
    </div>
  );
}
