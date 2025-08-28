import React from "react";
import { Star } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

export default function FeaturedProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-gray-50 shadow-md hover:shadow-lg transition flex gap-6 col-span-2 h-88 max-w-[480px] p-6 mx-auto">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-40 h-56 object-contain"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <Link
            to={`/product/${product.id}`}
            className="text-xl font-bold text-gray-900 hover:underline"
          >
            {product.name}
          </Link>

          <p className="text-lg font-semibold text-gray-800 mt-1">
            ${product.price}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 text-yellow-500 my-2">
            {[...Array(4)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
            <Star size={16} />
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-2">
            Latest smartphone with amazing features.
          </p>

          <p className="text-sm text-gray-600">Category: {product.category}</p>
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-6 py-3 rounded-lg mt-3 self-start"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
