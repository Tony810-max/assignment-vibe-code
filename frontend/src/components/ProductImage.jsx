import { useState } from "react";
import {
  categoryCode,
  categoryImages,
  categoryIcons,
} from "../utils/productVisuals";
import Symbol from "./Symbol";

export default function ProductImage({
  product,
  className = "w-full h-full object-contain",
  ...props
}) {
  const detected = categoryCode(product.product_name || product.name || "");
  const code =
    detected === "OTHER" ? categoryCode(product.category_name || "") : detected;
  const source = product.image_url || categoryImages[code];
  const [failedSource, setFailedSource] = useState(null);
  if (!source || failedSource === source)
    return (
      <span
        role="img"
        aria-label={product.name || product.product_name}
        className={`flex items-center justify-center text-primary-fixed bg-surface-container-lowest ${className}`}
      >
        <Symbol name={categoryIcons[code]} className="text-[64px]" />
      </span>
    );
  return (
    <img
      {...props}
      src={source}
      alt={product.name || product.product_name}
      className={className}
      onError={() => setFailedSource(source)}
      loading="lazy"
    />
  );
}
