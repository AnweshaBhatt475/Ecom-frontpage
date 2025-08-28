import React from "react";
// import { useState } from "react";
// import productsData from "../data/products";
// import ProductCard from "../components/ProductCard";
// import Sidebar from "../components/Sidebar";

// export default function Home() {
//   const [products, setProducts] = useState(productsData);

//   const handleFilter = ({ category, price }) => {
//     let filtered = productsData;
//     if (category !== "All") {
//       filtered = filtered.filter((p) => p.category === category);
//     }
//     filtered = filtered.filter((p) => p.price <= price);
//     setProducts(filtered);
//   };

//   return (
//     <div className="flex">
//       <Sidebar onFilter={handleFilter} />
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-3/4">
//         {products.length > 0 ? (
//           products.map((p) => <ProductCard key={p.id} product={p} />)
//         ) : (
//           <p>No products found</p>
//         )}
//       </div>
//     </div>
//   );
// }


import Sidebar from "../components/Sidebar.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import productsData from "../data/products.js";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export default function Home() {
  const [params] = useSearchParams();
  const category = params.get("category") || "All";
  const price = Number(params.get("price") || 1000);
  const priceMax = Number(params.get("priceMax") || 5000);
  const q = (params.get("q") || "").toLowerCase();

  const products = useMemo(() => {
    return productsData
      .filter((p) => (category === "All" ? true : p.category === category))
      .filter((p) => p.price <= price && p.price <= priceMax)
      .filter((p) =>
        q ? `${p.name} ${p.category}`.toLowerCase().includes(q) : true
      );
  }, [category, price, priceMax, q]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex gap-6">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <section className="flex-1">
          {/* Heading should be above product list */}
          <h1 className="text-2xl font-bold mb-4 text-blue-900">
            Product Listing
          </h1>

          {products.length === 0 ? (
            <div className="bg-white border rounded-xl p-8 text-center text-gray-600">
              No products found. Try adjusting filters.
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </section>
      </div>
    </div>
  );
}
