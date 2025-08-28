import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-2">
              <p>{item.name}</p>
              <p>${item.price}</p>
            </div>
          ))}
          <h2 className="mt-4 font-bold">Total: ${total}</h2>
        </div>
      )}
    </div>
  );
}
