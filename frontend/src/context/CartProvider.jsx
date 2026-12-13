import { useCallback, useEffect, useMemo, useState } from "react";

import { CartContext } from "./cartContext";

const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem("royal-dine-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCart);

  useEffect(() => {
    localStorage.setItem("royal-dine-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((food) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find((item) => item.id === food.id);

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...previousItems, { ...food, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((foodId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== foodId),
    );
  }, []);

  const updateQuantity = useCallback((foodId, quantity) => {
    if (quantity <= 0) {
      setCartItems((previousItems) =>
        previousItems.filter((item) => item.id !== foodId),
      );
      return;
    }

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === foodId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
