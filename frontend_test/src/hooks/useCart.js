import { useState } from 'react';
import cogoToast from 'cogo-toast';

export const useCart = (initialCart = []) => {
  const [cartItems, setCartItems] = useState(initialCart);

  const addToCart = (product) => {
    const addQty = product.quantity ?? 1;

    setCartItems((prev) => {
      const exist = prev.find(
        (item) =>
          item.id === product.id &&
          (item.selectedProductColor ?? null) === (product.selectedProductColor ?? null) &&
          (item.selectedProductSize ?? null) === (product.selectedProductSize ?? null)
      );

      if (exist) {
        cogoToast.info('Product already in cart', { position: 'bottom-left' });
        return prev.map((item) =>
          item.cartItemId === exist.cartItemId
            ? { ...item, quantity: item.quantity + addQty }
            : item
        );
      }

      cogoToast.success('Added to cart', { position: 'bottom-left' });
      return [...prev, { ...product, quantity: addQty, cartItemId: Date.now() }];
    });
  };

  const decreaseCart = (cartItemId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const deleteFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    cogoToast.error('Removed from cart', { position: 'bottom-left' });
  };

  const deleteAllFromCart = () => {
    setCartItems([]);
    cogoToast.error('Cart cleared', { position: 'bottom-left' });
  };

  return { cartItems, addToCart, decreaseCart, deleteFromCart, deleteAllFromCart };
};
