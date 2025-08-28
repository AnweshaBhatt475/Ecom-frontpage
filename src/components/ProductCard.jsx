//import React from "react";
// import { useCart } from "../context/CartContext.jsx";

// export default function ProductCard({ product }) {
//   const { addToCart } = useCart();

//   return (
//     <div className="w-56 bg-white rounded-xl shadow-md p-3 flex flex-col hover:shadow-lg transition">
//       {/* Product Image */}
//       <div className="w-full h-32 flex items-center justify-center mb-3">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="max-h-full max-w-full object-contain"
//         />
//       </div>

//       {/* Product Info */}
//       <h2 className="text-sm font-semibold text-black">{product.name}</h2>
//       <p className="text-black font-medium text-sm mt-1">${product.price}</p>

//       {/* Add to Cart Button */}
//       <button
//         onClick={() => addToCart(product)}
//         className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg mt-auto w-full font-medium transition"
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// }


// src/components/ProductCard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 1000); 
  };

  return (
    <div className="bg-gray-50 shadow-sm p-3 flex flex-col hover:shadow-md transition w-56 relative">
      <Link
        to={`/product/${product.id}`}
        className="w-full h-32 mb-3 flex items-center justify-center"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </Link>

      <Link
        to={`/product/${product.id}`}
        className="text-sm font-semibold text-black line-clamp-2"
      >
        {product.name}
      </Link>
      <p className="text-black font-medium text-sm mt-1">${product.price}</p>

      <button
        onClick={handleAdd}
        className="bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 mt-3 w-full font-medium rounded-lg"
      >
        Add to Cart
      </button>

      {/* ✅ Popup Notification */}
      {showPopup && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-green-600 text-white px-3 py-1 rounded-lg shadow text-xs">
          ✅ Added to cart
        </div>
      )}
    </div>
  );
}
