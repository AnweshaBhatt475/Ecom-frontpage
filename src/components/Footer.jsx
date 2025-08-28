//src/components/Footer.jsx
import React from "react";
import { Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#002d72] text-white px-8 py-6 mt-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        {/* Filters */}
        <div>
          <h3 className="font-semibold mb-2">Filters</h3>
          <ul className="space-y-1">
            <li>All</li>
            <li>Electronic</li>
          </ul>
          <p className="mt-4 text-xs">© 2024 American</p>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-semibold mb-2">About Us</h3>
          <ul className="space-y-1">
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex gap-3 mt-2">
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-blue-500 transition"
            >
              <Facebook className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-blue-500 transition"
            >
              <Twitter className="w-5 h-5 text-white" />
            </a>
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-blue-500 transition"
            >
              <Instagram className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


// import { Facebook, Twitter, Instagram } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-blue-800 text-white mt-10">
//       <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-3 text-sm">
//         <div>
//           <h4 className="font-semibold mb-2">Filters</h4>
//           <p>All</p><p>Electronics</p><p>Clothing</p>
//         </div>
//         <div>
//           <h4 className="font-semibold mb-2">About</h4>
//           <p>About Us</p><p>Contact</p>
//         </div>
//         <div className="flex items-center gap-3 justify-end">
//           <Facebook /><Twitter /><Instagram />
//         </div>
//       </div>
//       <div className="text-center text-xs py-3 bg-blue-900">© 2025 YourStore</div>
//     </footer>
//   );
// }
