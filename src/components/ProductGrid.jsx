import React from "react";
import ProductCard from "./ProductCard.jsx";
import FeaturedProductCard from "./FeaturedProductCard.jsx";

export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((p) =>
        p.name.toLowerCase() === "smartphone" ? (
          <FeaturedProductCard key={p.id} product={p} />
        ) : (
          <ProductCard key={p.id} product={p} />
        )
      )}
    </div>
  );
}
