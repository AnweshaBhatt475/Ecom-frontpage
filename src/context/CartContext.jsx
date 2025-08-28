import React from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.id === product.id);
      if (i !== -1) {
        const arr = [...prev];
        arr[i] = { ...arr[i], qty: arr[i].qty + qty };
        return arr;
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  const updateQty = (id, qty) =>
    setItems((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: qty > 0 ? qty : 1 } : p // ✅ always at least 1
      )
    );

  // ✅ unique products count only
  const count = useMemo(() => items.length, [items]);

  const total = useMemo(
    () => items.reduce((s, i) => s + i.price * i.qty, 0),
    [items]
  );

  return (
    <Ctx.Provider
      value={{ items, addToCart, removeFromCart, updateQty, count, total }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx);
