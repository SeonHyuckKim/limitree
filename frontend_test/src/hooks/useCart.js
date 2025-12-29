import { useState } from 'react';
import cogoToast from 'cogo-toast';
import * as cartApi from '../api/cartApi';


export const useCart = (initialCart = []) =>{
  const [cartItems, setCartItems] = useState(initialCart);
  const addToCart = async (product) => {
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

      
     

      console.log("exist" , exist );
      console.log("기존상품" , product );

      cogoToast.success('Added to cart', { position: 'bottom-left' });
      //return [...prev, { ...product, quantity: addQty, cartItemId: Date.now() }];
      return [...prev, { ...product, quantity: addQty, cartItemId: Date.now() }]; //cartItemId를 백엔드에서 받아오도록 수정
    
      
    
    });
    
      alert("5여기얌????????");
      const sendData = {
          ...cartItems, // 기존 상태
          //id: product.id,
          userId : "guard1",
          //quantity: 1
      };

    
      console.log("product :: ", product);
      console.log("손보연sendData :: ", sendData);
      const responseJsonObject = await cartApi.cartWriteAction(sendData);
    const cartItemId = responseJsonObject.data;

    product.cartItemId = cartItemId;
    console.log("손보연cartWriteAction responseJsonObject :: ", responseJsonObject);    
    console.log("체리쉬러브 :: ", product);
  };

/*
export const useCart = (initialCart = []) =>{
  const [cartItems, setCartItems] = useState(initialCart);
  const addToCart = async (product) => {
  const addQty = product.quantity ?? 1;

    const sendData = {
      ...product,
      cartItemId: product.cartItemId ?? null,
      id: product.id,
      userId: "guard1",
      quantity: addQty,
    };
    let cartItemId;

    try {
      const response = await cartApi.cartWriteAction(sendData);
      cartItemId = response.data;
      product.cartItemId = cartItemId;
    } catch (error) {
      console.error(error);
      cogoToast.error("장바구니 저장 실패", { position: "bottom-left" });
      return;
    }

    setCartItems((prev) => {
      const makeKey = (p) =>
        `${p.id}_${p.selectedProductColor ?? ""}_${p.selectedProductSize ?? ""}`;

      const exist = prev.find((item) => makeKey(item) === makeKey(product));

      if (exist) {
        cogoToast.info("이미 장바구니에 있습니다.", { position: "bottom-left" });
        return prev.map((item) =>
          makeKey(item) === makeKey(product)
            ? { ...item, quantity: item.quantity + addQty, cartItemId }
            : item
        );
      }

      cogoToast.success("장바구니에 추가되었습니다.", { position: "bottom-left" });
      return [...prev, { ...product, quantity: addQty, cartItemId }];
    });
    return {
      cartItems,
      addToCart,
      // decreaseCart, deleteFromCart, deleteAllFromCart 등 다른 함수들도 여기에 넣어야 함
    }; 
  };
*/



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
