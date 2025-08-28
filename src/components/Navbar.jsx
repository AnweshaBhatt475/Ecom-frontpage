// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";

export default function Navbar() {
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
          <div className="w-full max-w-2xl">
            <div className="relative">
              {/* Search icon inside input */}
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white"
              />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full pl-12 pr-4 py-2.5 rounded-md bg-blue-700 border border-blue-500 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
          </div>
        </div>

        {/* Right: Cart button */}
        <div className="flex-shrink-0 ml-4">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-md"
          >
            <ShoppingCart size={18} />
            <span className="font-medium">Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
