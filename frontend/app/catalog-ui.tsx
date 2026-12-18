import Image from "next/image";
import type { Product } from "@/types/product";
import { Icon } from "./icons";
import products from "./products.json";

const catalog: Product[] = products;
const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format;

export function ProductGrid() {
  return (
    <div className="product-grid">
      {catalog.map((product) => (
        <article key={product.product_id} className="product-card">
          <div
            className="product-photo"
            style={{ backgroundColor: product.color }}
          >
            <Image
              src={product.image_uri}
              alt=""
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 950px) 30vw, 22vw"
            />
            {product.badge && (
              <span
                className={`product-badge ${product.badge === "NEW" ? "badge-new" : ""}`}
              >
                {product.badge}
              </span>
            )}
          </div>
          <div className="product-info">
            <div className="product-category">{product.category}</div>
            <h3>{product.title}</h3>
            <span
              className="rating"
              aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}
            >
              <Icon name="star" size={16} /> <b>{product.rating.toFixed(1)}</b>{" "}
              <span>({product.reviews})</span>
            </span>
            <span className="price">
              {formatPrice(product.price)}
              {product.originalPrice !== undefined && (
                <del>{formatPrice(product.originalPrice)}</del>
              )}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
