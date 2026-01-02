import { useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import { useUserContext } from '../context/UserContext';

import * as wishlistApi from '../api/wishlistApi';

export const useWishlist = (initialWishlist = []) => {
    const { loginUser } = useUserContext();
    const userId = loginUser?.userId;

  const [wishlistItems, setWishlistItems] = useState(initialWishlist);

  const addToWishlist = async (product) => {
    const userId = loginUser?.userId;

    if (!userId) {
      cogoToast.error('로그인이 필요합니다.', { position: 'bottom-left' });
      return;
    }

    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        cogoToast.info('Product already in wishlist', { position: 'bottom-left' });
        return prev;
      }
      cogoToast.success('Added to wishlist', { position: 'bottom-left' });
      return [...prev, product];
    });

    const exist = wishlistItems.find(item => item.id === product.id);
    if (!exist) {
      const sendData = {
          ...product,
          userId: userId,
          id: product.id,
          wishlistId:null
        };      
        console.log("헤이 sendData :: ", sendData);
        await wishlistApi.wishlisttWriteAction(sendData);
    }

  };

  // wishlist 목록 불러오기
  useEffect(() => {
    if (!userId) {
      setWishlistItems([]);
      return;
    }
    const fetchCart = async () => {

      const responseJsonObject = await wishlistApi.wishlisList(userId);
      if (responseJsonObject.status === 1) {
        const data = responseJsonObject.data;
        const normalized = data.map(item => ({
          wishlistId:item.wishlistId,
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          discount: item.product.discount,
          stock: item.product.stock,
          image: item.product.image,
          variation: [],
          affiliateLink: null
        }));
        setWishlistItems(normalized);
      }
    };
    fetchCart();
  }, [userId]);

  const deleteFromWishlist = async(productId) => {
    console.log("e데이터들 ??" , wishlistItems);
    for (let i = 0; i < wishlistItems.length; i++) {
      if (wishlistItems[i].id === productId) {
        const wishlistId1 = wishlistItems[i].wishlistId;
    alert("1삭제할꺼야??" + wishlistId1);
        await wishlistApi.wishlistDeleteWishlistId(wishlistId1);
          return;
      }
    }
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    cogoToast.error('Removed from wishlist', { position: 'bottom-left' });
  };

  const deleteAllFromWishlist = async () => {
    await wishlistApi.wishlistDeleteUserId(userId);    
    setWishlistItems([]);
    cogoToast.error('Wishlist cleared', { position: 'bottom-left' });
  };

  return { wishlistItems, addToWishlist, deleteFromWishlist, deleteAllFromWishlist };
};
