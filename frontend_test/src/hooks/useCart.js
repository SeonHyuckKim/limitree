import { useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import * as cartApi from '../api/cartApi';


export const useCart = (initialCart = []) =>{
  const [cartItems, setCartItems] = useState(initialCart);

  
  
  useEffect(() => {
    const fetchCart = async () => {
    const responseJsonObject = await cartApi.cartList("guard1");

      if (responseJsonObject.status === 1) {
        const data = responseJsonObject.data;
        console.log("asdasdasdasdsad",responseJsonObject.data);
        const normalized = data.map(item => ({
        cartItemId: item.cartItemId,
        quantity: item.quantity,
        id: item.id,
        userId: item.userId,
        image:"/assets/img/product/fashion/1.jpg",
      }));
      
      setCartItems(normalized);
    }
  };

  fetchCart();
}, []);
  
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
          ...product, // 기존 상태
          id: product.id,
          userId : "guard1",
          quantity: product.quantity ?? 1
      };

    
      console.log("product :: ", product);
      console.log("손보연sendData :: ", sendData);
      const responseJsonObject = await cartApi.cartWriteAction(sendData);
    const cartItemId = responseJsonObject.data;

    product.cartItemId = cartItemId;
    console.log("손보연cartWriteAction responseJsonObject :: ", responseJsonObject);    
    console.log("체리쉬러브 :: ", product);
  };



  const decreaseCart = async (cartItemId) => {
    //START 백엔드 수정 호출

    for (let i = 0; i < cartItems.length; i++) {
      if (cartItems[i].cartItemId === cartItemId) {
        const sendData = {
          ...cartItems[i], // 기존 상태
          quantity: cartItems[i].quantity - 1 // 수량 감소
        };
        if(sendData.quantity <= 0){
          const responseJsonObject = await cartApi.cartDeleteCartItemId(cartItemId);
        console.log("cartModifyCartItemId responseJsonObject :: ", responseJsonObject);
          return;
        }
        else{
          const responseJsonObject = await cartApi.cartModifyCartItem(sendData);
        }
        break;
      }
    }
    //END 백엔드 수정 호출

    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const deleteFromCart = async (cartItemId) => {
    //START 백엔드 삭제 호출
    const responseJsonObject = await cartApi.cartDeleteCartItemId(cartItemId);
    console.log("cartDeleteAction responseJsonObject :: ", responseJsonObject);
    //END 백엔드 삭제 호출
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    cogoToast.error('Removed from cart', { position: 'bottom-left' });
  };

  const deleteAllFromCart = async() => {
    //START 백엔드 삭제 호출
    const responseJsonObject = await cartApi.cartDeleteUserId("guard1");
    console.log("deleteAllFromCart responseJsonObject :: ", responseJsonObject);
    //END 백엔드 삭제 호출    
    setCartItems([]);
    cogoToast.error('Cart cleared', { position: 'bottom-left' });
  };

  return { cartItems, addToCart, decreaseCart, deleteFromCart, deleteAllFromCart };
};
