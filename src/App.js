import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./lib/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import OrderSent from "./pages/OrderSent";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Corporate from "./pages/Corporate";
import WhatsAppFab from "./components/WhatsAppFab";
import DesignPage from "./designs/DesignPage";
import Dashboard from "./pages/Dashboard";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shop() {
  return (
    <>
      <Header />
      <main id="main">
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/gift/:slug" element={<Product />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-sent" element={<OrderSent />} />
        <Route path="/corporate" element={<Corporate />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Routes>
          {/* Review-only design directions; they bring their own header and footer. */}
          <Route path="/designs/:id" element={<main id="main"><DesignPage /></main>} />
          <Route path="/dashboard" element={<main id="main"><Dashboard /></main>} />
          <Route path="*" element={<Shop />} />
        </Routes>
        <WhatsAppFab />
        <CartDrawer />
      </CartProvider>
    </Router>
  );
}

export default App;
