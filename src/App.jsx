import { NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { CartPage } from "./pages/CartPage";
import { Checkout } from "./pages/Checkout";
import { Admin } from "./pages/Admin";
import { useCart } from "./state/contexts";
import "./styles/main.css";

export default function App() {
  const { cart } = useCart();
  const user = useSelector((state) => state.user);

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">CITY MORGUE</NavLink>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/cart">Cart ({cart.items.length})</NavLink>
          <NavLink to="/checkout">Checkout</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
        <span className="jwt">{user.name} / JWT</span>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
}
