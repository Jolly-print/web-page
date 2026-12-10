import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();
const STORAGE_KEY = 'jolly-print-cart-v2';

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

  const addToCart = ({ id, name, img, unit = 'pzas' }, options, quantity = 1) => {
    const key = `${id}|${JSON.stringify(options)}`;
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.key === key);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, quantity: item.quantity + quantity } : item));
      }
      return [...prev, { key, id, name, img, unit, options, quantity }];
    });
  };

  const removeFromCart = (index) => setCart((prev) => prev.filter((_, i) => i !== index));

  const updateQuantity = (index, value) => {
    const quantity = Math.max(1, parseInt(value, 10) || 1);
    setCart((prev) => prev.map((item, i) => (i === index ? { ...item, quantity } : item)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.length;

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, estado, setEstado }}
    >
      {children}
    </CartContext.Provider>
  );
};
