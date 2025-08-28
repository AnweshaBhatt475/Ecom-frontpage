// App.jsx
import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import ProductDetails from "./pages/ProductDetails";
// import Cart from "./pages/Cart";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import { CartProvider } from "./context/CartContext";

// function App() {
//   return (
//     <CartProvider>
//       <Router>
//         <div className="flex flex-col min-h-screen">
//           {/* Navbar always visible */}
//           <Navbar />

//           {/* Page Content */}
//           <main className="flex-grow">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/product/:id" element={<ProductDetails />} />
//               <Route path="/cart" element={<Cart />} />
//             </Routes>
//           </main>

//           {/* Footer always visible */}
//           <Footer />
//         </div>
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;


import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import CartPage from "./pages/Cart.jsx";
import Footer from "./components/Footer.jsx";
import { CartProvider } from "./context/CartContext.jsx";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
