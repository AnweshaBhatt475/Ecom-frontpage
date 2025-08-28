import React from "react";
import { useParams } from "react-router-dom";
import data from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const product = data.find((p) => String(p.id) === id);
  const { addToCart } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  if (!product)
    return (
      <div className="max-w-6xl mx-auto px-4 py-10 text-center text-gray-600">
        Product not found.
      </div>
    );

  const handleAdd = () => {
    const q = Number(document.getElementById("qty").value || 1);
    addToCart(product, q);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000); // auto hide after 2s
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      {/* Left: Image */}
      <div className="bg-white border rounded-2xl shadow-md p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-96 object-contain"
        />
      </div>

      {/* Right: Details */}
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
        <p className="text-2xl font-semibold mt-2 text-blue-700">
          ${product.price}
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed">
          {product.description}
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Category: <span className="font-medium">{product.category}</span>
        </p>

        {/* Quantity + Add to Cart */}
        <div className="mt-6 flex gap-4 items-center">
          <input
            type="number"
            min="1"
            defaultValue={1}
            id="qty"
            className="w-20 border border-gray-300 rounded-lg p-2 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2.5 rounded-lg font-medium shadow"
          >
            Add to Cart
          </button>
        </div>

        {/* Optional Reviews Section */}
        <div className="mt-10 border-t pt-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">Reviews</h2>
          <p className="text-sm text-gray-500 italic">
            No reviews yet. Be the first to review this product!
          </p>
        </div>
      </div>

      {/* ✅ Popup Notification */}
      {showPopup && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300">
          ✅ {product.name} added to cart
        </div>
      )}
    </div>
  );
}
