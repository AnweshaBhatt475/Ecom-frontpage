// src/components/Header.jsx
import React from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ShoppingCart, Search, User } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function Header() {
  const { count } = useCart();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";

  const onSubmit = (e) => {
    e.preventDefault();
    const value = e.target.search.value.trim();
    setParams((p) => {
      if (value) {
        p.set("q", value);
      } else {
        p.delete("q");
      }
      return p;
    });
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="text-2xl font-semibold leading-none">
            Logo
          </Link>
        </div>

        {/* Center: Search */}
        <div className="flex-1 flex justify-center">
          <form onSubmit={onSubmit} className="w-full max-w-2xl relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white"
            />
            <input
              name="search"
              value={q} // <-- controlled input
              onChange={(e) =>
                setParams((p) => {
                  if (e.target.value.trim()) {
                    p.set("q", e.target.value.trim());
                  } else {
                    p.delete("q");
                  }
                  return p;
                })
              }
              placeholder="Search for products..."
              className="w-full pl-12 pr-4 py-2.5 rounded-md bg-blue-700 border border-blue-500 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white"
            />
          </form>
        </div>

        {/* Right: Cart + Profile */}
        <div className="flex items-center gap-3 ml-4">
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-md"
          >
            <ShoppingCart size={18} />
            <span className="font-medium">Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 text-xs bg-white text-blue-700 rounded-full px-1.5">
                {count}
              </span>
            )}
          </Link>

          {/* Profile / Avatar */}
          <Link
            to="/profile"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-900 hover:bg-blue-800"
          >
            <User size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
