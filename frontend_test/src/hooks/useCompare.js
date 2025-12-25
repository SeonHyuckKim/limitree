import { useState } from 'react';
import cogoToast from 'cogo-toast';

export const useCompare = (initialCompare = []) => {
  const [compareItems, setCompareItems] = useState(initialCompare);

  const addToCompare = (product) => {
    setCompareItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        cogoToast.info('Product already in compare', { position: 'bottom-left' });
        return prev;
      }
      cogoToast.success('Added to compare', { position: 'bottom-left' });
      return [...prev, product];
    });
  };

  const deleteFromCompare = (productId) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== productId));
    cogoToast.error('Removed from compare', { position: 'bottom-left' });
  };

  const deleteAllFromCompare = () => {
    setCompareItems([]);
    cogoToast.error('Compare list cleared', { position: 'bottom-left' });
  };

  return { compareItems, addToCompare, deleteFromCompare, deleteAllFromCompare };
};
