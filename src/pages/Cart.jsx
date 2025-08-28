import React from "react";
// import { useCart } from "../context/CartContext.jsx";

// export default function Cart() {
//   const { cart } = useCart();

//   const total = cart.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">Your Cart</h1>
//       {cart.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         <div>
//           {cart.map((item, index) => (
//             <div key={index} className="flex justify-between border-b py-2">
//               <p>{item.name}</p>
//               <p>${item.price}</p>
//             </div>
//           ))}
//           <h2 className="mt-4 font-bold">Total: ${total}</h2>
//         </div>
//       )}
//     </div>
//   );
// }


import { useCart } from "../context/CartContext.jsx";

export default function CartPage() {
  const { items, updateQty, removeFromCart, total } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div className="bg-white border rounded-xl p-8 text-center">
          Your cart is empty.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((it) => (
              <div
                key={it.id}
                className="bg-white border rounded-xl p-4 flex items-center gap-4"
              >
                <img
                  src={it.image}
                  alt={it.name}
                  className="w-16 h-16 object-contain"
                />
                <div className="flex-1">
                  <p className="font-semibold">{it.name}</p>
                  <p className="text-sm text-gray-600">${it.price}</p>
                </div>
                <input
                  type="number"
                  min="1"
                  value={it.qty}
                  onChange={(e) =>
                    updateQty(it.id, Math.max(1, Number(e.target.value)))
                  } // ✅ never goes below 1
                  className="w-20 border rounded-lg p-2"
                />
                <button
                  onClick={() => removeFromCart(it.id)}
                  className="text-red-600 font-medium px-3 py-1"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="bg-white border rounded-xl p-5 h-fit">
            <h2 className="font-semibold mb-3">Summary</h2>
            <div className="flex justify-between mb-1">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
