import { useState } from 'react';
import cogoToast from 'cogo-toast';

export const useWishlist = (initialWishlist = []) => {
  const [wishlistItems, setWishlistItems] = useState(initialWishlist);

  const addToWishlist = (product) => {
    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        cogoToast.info('Product already in wishlist', { position: 'bottom-left' });
        return prev;
      }
      cogoToast.success('Added to wishlist', { position: 'bottom-left' });
      return [...prev, product];
    });
  };

  const deleteFromWishlist = (productId) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    cogoToast.error('Removed from wishlist', { position: 'bottom-left' });
  };

  const deleteAllFromWishlist = () => {
    setWishlistItems([]);
    cogoToast.error('Wishlist cleared', { position: 'bottom-left' });
  };

  return { wishlistItems, addToWishlist, deleteFromWishlist, deleteAllFromWishlist };
};
