import { useState } from 'react';
import cogoToast from 'cogo-toast';

export const useCompare = (initialCompare = []) => {
  const [compareItems, setCompareItems] = useState(initialCompare);

  const addToCompare = (product) => {
    setCompareItems((prev) => {
      if (prev.find((item) => item.id === product.id)) { // find() 로 돌려서 해당 같은 product.id를 찾으면 비교 종료한다. 
        cogoToast.info('Product already in compare', { position: 'bottom-left' });
        return prev; // 해당하는 같은 제품이 있을 경우 기존의 cartItems 반환. 
      }
      cogoToast.success('Added to compare', { position: 'bottom-left' });
      return [...prev, product]; // 해당하는 제품이 cartItems에 없는경우 기존 배열에 해당 제품을 추가하여 반환. 
    });
  };

  const deleteFromCompare = (product) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== product.id)); // 삭제할 상품과 다른 상품들을 한해서 새로운 배열 생성. 
    cogoToast.error('Removed from compare', { position: 'bottom-left' });
  };

  const deleteAllFromCompare = () => {
    setCompareItems([]);
    cogoToast.error('Compare list cleared', { position: 'bottom-left' });
  };

  return { compareItems, addToCompare, deleteFromCompare, deleteAllFromCompare };
};
