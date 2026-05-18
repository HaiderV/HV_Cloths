import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./MainLayout";
import AuthLayout from "./AuthLayout";
import { CartProvider } from "./context/CartContext";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Cart from "./pages/Cart";
import Settings from "./pages/Settings";
import Login from "./pages/LogIn";
import Register from "./pages/Register";
import Card from "./pages/Card";
import Invoice from "./pages/invoice";
import ScrollToTop from "./Components/ScrollToTop";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Routes WITH Navbar */}
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/product/:id" element={<Card />} />
          </Route>

          {/* Routes WITHOUT Navbar */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
