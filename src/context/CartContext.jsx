import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, size, technique, color, quantity = 1) => {
    setCart(prevCart => {
      // Check if same product, size, technique, and color is already in cart
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && item.size === size && item.technique === technique && item.color === color
      );

      if (existingItemIndex >= 0) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      }

      return [...prevCart, { ...product, size, technique, color, quantity }];
    });
  };

  const removeFromCart = (indexToRemove) => {
    setCart(prevCart => prevCart.filter((_, idx) => idx !== indexToRemove));
  };

  const updateQuantity = (indexToUpdate, newQuantity) => {
    setCart(prevCart => {
      const updatedCart = [...prevCart];
      if (newQuantity < 1) newQuantity = 1; // Minimum 1
      updatedCart[indexToUpdate].quantity = parseInt(newQuantity) || 1;
      return updatedCart;
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartBaseSubtotal = cart.reduce((total, item) => total + (item.basePrice * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartCount, cartBaseSubtotal }}>
      {children}
    </CartContext.Provider>
  );
};
