import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();
const STORAGE_KEY = 'jolly-print-cart-v1';

// eslint-disable-next-line react/only-export-components
export const useCart = () => useContext(CartContext);

const loadStored = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { cart: Array.isArray(data?.cart) ? data.cart : [], estado: data?.estado || '' };
  } catch {
    return { cart: [], estado: '' };
  }
};

export const CartProvider = ({ children }) => {
  const [initial] = useState(loadStored);
  const [cart, setCart] = useState(initial.cart);
  const [estado, setEstado] = useState(initial.estado);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, estado }));
    } catch {
      // storage unavailable (private mode); cart still works in memory
    }
  }, [cart, estado]);

  const addToCart = (product, size, technique, color, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === product.id && item.size === size && item.technique === technique && item.color === color
      );
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, quantity: item.quantity + quantity } : item));
      }
      return [...prev, { ...product, size, technique, color, quantity }];
    });
  };

  const removeFromCart = (index) => setCart((prev) => prev.filter((_, i) => i !== index));

  const updateQuantity = (index, value) => {
    const quantity = Math.max(1, parseInt(value, 10) || 1);
    setCart((prev) => prev.map((item, i) => (i === index ? { ...item, quantity } : item)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, estado, setEstado }}
    >
      {children}
    </CartContext.Provider>
  );
};
