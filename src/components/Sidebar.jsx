// src/components/Sidebar.jsx
//import React, { useState } from "react";
// import { Tag, DollarSign } from "lucide-react"; // icons from lucide-react

// export default function Sidebar({ onFilter }) {
//   const [category, setCategory] = useState("All");
//   const [price, setPrice] = useState(1000);

//   const [category2, setCategory2] = useState("All");
//   const [price2, setPrice2] = useState(5000);

//   // Trigger filters live
//   const handleFilter = (c, p) => {
//     onFilter({ category: c, price: p });
//   };

//   // ✅ Custom Radio Button (reusable)
//   const CustomRadio = ({ name, value, checked, onChange, label, dark }) => (
//     <label className="flex items-center space-x-2 cursor-pointer">
//       <input
//         type="radio"
//         name={name}
//         value={value}
//         checked={checked}
//         onChange={onChange}
//         className={`appearance-none w-4 h-4 rounded-full border-2 ${
//           dark
//             ? checked
//               ? "bg-white border-white"
//               : "border-white/50"
//             : checked
//             ? "bg-blue-700 border-blue-700"
//             : "border-gray-400"
//         } checked:bg-current checked:ring-2 checked:ring-offset-2 ${
//           dark
//             ? "checked:ring-white checked:ring-offset-blue-700"
//             : "checked:ring-blue-700 checked:ring-offset-white"
//         }`}
//       />
//       <span>{label}</span>
//     </label>
//   );

//   return (
//     <aside className="w-72 p-4 space-y-6">
//       {/* Blue Filters Card */}
//       <div className="bg-blue-700 text-white rounded-xl p-6 shadow-md">
//         <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
//           <Tag size={20} /> Filters
//         </h2>

//         {/* Category */}
//         <div className="mb-6">
//           <h3 className="text-md font-semibold mb-2">Category</h3>
//           <div className="space-y-2">
//             {["All", "Electronics", "Clothing", "Home"].map((cat) => (
//               <CustomRadio
//                 key={cat}
//                 name="category1"
//                 value={cat}
//                 label={cat}
//                 checked={category === cat}
//                 onChange={(e) => {
//                   setCategory(e.target.value);
//                   handleFilter(e.target.value, price);
//                 }}
//                 dark
//               />
//             ))}
//           </div>
//         </div>

//         {/* Price Slider */}
//         <div>
//           <h3 className="text-md font-semibold mb-2 flex items-center gap-2">
//             <DollarSign size={18} /> Price
//           </h3>
//           <input
//             type="range"
//             min="0"
//             max="1000"
//             value={price}
//             onChange={(e) => {
//               setPrice(e.target.value);
//               handleFilter(category, e.target.value);
//             }}
//             className="w-full accent-white"
//           />
//           <div className="flex justify-between text-sm mt-1">
//             <span>0</span>
//             <span>{price}</span>
//           </div>
//         </div>
//       </div>

//       {/* White Cacyroy Card */}
//       <div className="bg-white rounded-xl p-6 shadow-md border">
//         <h2 className="text-lg font-bold mb-4">Cacyroy</h2>

//         {/* Category */}
//         <div className="mb-6">
//           <div className="space-y-2 text-gray-700">
//             {["All", "Electronics", "Clothing", "Home"].map((cat) => (
//               <CustomRadio
//                 key={cat}
//                 name="category2"
//                 value={cat}
//                 label={cat}
//                 checked={category2 === cat}
//                 onChange={(e) => {
//                   setCategory2(e.target.value);
//                   handleFilter(e.target.value, price2);
//                 }}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Price Input */}
//         <div>
//           <h3 className="text-md font-semibold mb-2 flex items-center gap-2 text-gray-700">
//             <DollarSign size={18} /> Price
//           </h3>
//           <input
//             type="number"
//             min="0"
//             max="5000"
//             value={price2}
//             onChange={(e) => {
//               setPrice2(e.target.value);
//               handleFilter(category2, e.target.value);
//             }}
//             className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//       </div>
//     </aside>
//   );
// }


import React, { useState, useEffect } from "react";
import { Tag, DollarSign } from "lucide-react";
import { useSearchParams } from "react-router-dom";

const Radio = ({ name, label, value, checked, onChange, dark }) => (
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className={`appearance-none w-4 h-4 rounded-full border-2 
        ${dark
          ? checked ? "bg-white border-white" : "border-white/60"
          : checked ? "bg-blue-700 border-blue-700" : "border-gray-400"}
        checked:ring-2 ${dark ? "checked:ring-white checked:ring-offset-blue-700" : "checked:ring-blue-700 checked:ring-offset-white"}
        checked:ring-offset-2`}
    />
    <span className={`${dark ? "text-white" : "text-gray-800"}`}>{label}</span>
  </label>
);

export default function Sidebar() {
  const [params, setParams] = useSearchParams();
  const [cat1, setCat1] = useState(params.get("category") || "All");
  const [price1, setPrice1] = useState(Number(params.get("price") || 1000));
  const [cat2, setCat2] = useState(cat1);
  const [price2, setPrice2] = useState(Number(params.get("priceMax") || 5000));

  // sync to URL
  useEffect(() => {
    setParams(p => {
      p.set("category", cat1);
      p.set("price", String(price1));
      p.set("priceMax", String(price2));
      return p;
    });
  }, [cat1, price1, price2, setParams]);

  return (
    <aside className="w-72 shrink-0 pt-6">
      {/* Blue card */}
      <div className="bg-blue-700 text-white rounded-xl p-5 shadow-md">
        <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
          <Tag size={18} /> Filters
        </h2>

        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-2">Category</h3>
          <div className="space-y-2">
            {["All", "Electronics", "Clothing", "Home"].map(c => (
              <Radio
                key={c}
                name="cat-1"
                label={c}
                value={c}
                checked={cat1 === c}
                onChange={(e) => setCat1(e.target.value)}
                dark
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <DollarSign size={16} /> Price
          </h3>
          <input
            type="range"
            min="0"
            max="1000"
            value={price1}
            onChange={(e) => setPrice1(Number(e.target.value))}
            className="w-full accent-white"
          />
          <div className="flex justify-between text-xs mt-1">
            <span>0</span><span>{price1}</span>
          </div>
        </div>
      </div>

      {/* White card */}
      <div className="bg-white rounded-xl p-5 shadow-md border mt-4">
        <h2 className="text-base font-bold mb-3">Cacyroy</h2>
        <div className="mb-6 text-gray-800 space-y-2">
          {["All", "Electronics", "Clothing", "Home"].map(c => (
            <Radio
              key={c}
              name="cat-2"
              label={c}
              value={c}
              checked={cat2 === c}
              onChange={(e) => setCat2(e.target.value)}
              dark={false}
            />
          ))}
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2 text-gray-800">
            <DollarSign size={16} /> Price
          </h3>
          <input
            type="number"
            min="0"
            max="5000"
            value={price2}
            onChange={(e) => setPrice2(Number(e.target.value))}
            className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </aside>
  );
}
