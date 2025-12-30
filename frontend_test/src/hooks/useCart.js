import { useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import * as cartApi from '../api/cartApi';


export const useCart = (initialCart = []) =>{
  const [cartItems, setCartItems] = useState(initialCart);

  
  //카트 목록 불러오기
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
  
  //카트 항목 추가
  const addToCart = async (product) => {
    let cartItemId = null;

    alert("5product.quantity :: "+product.quantity);
    const exist = cartItems.find(
      (item) =>
        item.id === product.id  
    );
    if (exist) {
      alert("수량변경");
      //START 기존 항목 수량 변경
      for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === product.id) {
          const sendData = {
            ...cartItems[i], // 기존 상태

            quantity: cartItems[i].quantity + (product.quantity ?? 1),
            cartItemId: cartItems[i].cartItemId,
            userId : "guard1",
            id : product.id
          }
          cartItemId = cartItems[i].cartItemId;
          console.log("sendData 수량수정 :: ", sendData); 
          const responseJsonObject = await cartApi.cartModifyCartItem(sendData);
          console.log("수량수정cartModifyCartItem responseJsonObject :: ", responseJsonObject);  
          break          
        }
      }
      //END 기존 항목 수량 변경
        
    }
    else{
      alert("신규등록");
      //START 신규 등록

      const sendData = {
          ...product, // 기존 상태
          id: product.id,
          userId : "guard1",
          quantity: product.quantity ?? 1
      };
      console.log("sendData 신규입력 :: ", sendData); 
      const responseJsonObject = await cartApi.cartWriteAction(sendData);
      cartItemId = responseJsonObject.data;
      alert("cartItemId :: "+cartItemId);
      product.cartItemId = cartItemId;

      //END 신규 등록      
    }


    const addQty = product.quantity ?? 1; 
    setCartItems((prev) => {
     
      const exist = prev.find(
        (item) =>
          item.id === product.id 
        /*
        (item) =>
          item.id === product.id &&
          (item.selectedProductColor ?? null) === (product.selectedProductColor ?? null) &&
          (item.selectedProductSize ?? null) === (product.selectedProductSize ?? null)
          */
      );

      if (exist) {
        cogoToast.info('Product already in cart', { position: 'bottom-left' });
        return prev.map((item) =>
          item.cartItemId === exist.cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      cogoToast.success('Added to cart', { position: 'bottom-left' });
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          //cartItemId: Date.now(),
          cartItemId:cartItemId,
        },
      ];

    });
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
