import { useEffect, useMemo, useReducer, useState } from "react";
import { Cart } from "../models/storeModels";
import { CartContext, CategoryContext } from "./contexts";

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((item) => item.id === action.product.id);
      if (existing) {
        return { items: state.items.map((item) => item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item) };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "quantity":
      return { items: state.items.map((item) => item.id === action.id ? { ...item, quantity: Math.max(1, action.quantity) } : item) };
    case "remove":
      return { items: state.items.filter((item) => item.id !== action.id) };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

export function AppStateProvider({ children }) {
  const [cartState, dispatch] = useReducer(cartReducer, { items: JSON.parse(localStorage.getItem("cart") || "[]") });
  const [currentCategory, setCurrentCategory] = useState("all");
  const cart = useMemo(() => new Cart(cartState.items), [cartState.items]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartState.items));
  }, [cartState.items]);

  return (
    <CategoryContext.Provider value={{ currentCategory, setCurrentCategory }}>
      <CartContext.Provider value={{ cart, dispatch }}>
        {children}
      </CartContext.Provider>
    </CategoryContext.Provider>
  );
}
