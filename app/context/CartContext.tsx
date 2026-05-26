"use client";

import { createContext, useContext, useState, useEffect } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  img: string;
};

type CartContextType = {
  cart: number[];
  wishlist: Product[];
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

// SAFE LOCALSTORAGE
const getStorage = (key: string) => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  useEffect(() => {
    setCart(getStorage("cart"));
    setWishlist(getStorage("wishlist"));
  }, []);

  // CART
  const addToCart = (id: number) => {
    setCart((prev) => {
      const updated = [...prev, id];
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const updated = prev.filter((x) => x !== id);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
  };

  // ❤️ WISHLIST (REAL DATA)
  const addToWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      const updated = exists ? prev : [...prev, product];

      localStorage.setItem("wishlist", JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem("wishlist", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("Cart must be inside provider");
  return ctx;
};