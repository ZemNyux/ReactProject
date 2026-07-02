import { createContext, useContext } from "react";

export const CartContext = createContext(null);
export const CategoryContext = createContext(null);

export const useCart = () => useContext(CartContext);
export const useCategory = () => useContext(CategoryContext);
