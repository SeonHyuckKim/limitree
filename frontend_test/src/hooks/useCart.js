import { useContext, useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import * as cartApi from '../api/cartApi';
import { useUserContext } from '../context/UserContext';


export const useCart = () =>{
  const { loginUser } = useUserContext();
  const [cartItems, setCartItems] = useState([]);
  const userId = loginUser?.userId;

  //카트 목록 불러오기
  useEffect(() => {
     if (!userId) {
      setCartItems([]);
      return;
    }
    const fetchCart = async () => {
    const responseJsonObject = await cartApi.cartList(userId);
      console.log("123123123",responseJsonObject);
      if (responseJsonObject.status === 1) {
        const data = responseJsonObject.data;
        console.log("asdasdasdasdsad",responseJsonObject.data);
        const normalized = data.map(item => ({
        cartItemId: item.cartItemId,
        //quantity: item.quantity,
        quantity: item.quantity ?? item.product.quantity,
        id: item.product.id,
        userId: item.userId,
        image:item.product.image,
        price:item.product.price,
        name:item.product.name
      }));
      console.log("#########normalized",normalized);
      setCartItems(normalized);
    }
  };

  fetchCart();
}, [userId]);
  
  //카트 항목 추가
  const addToCart = async (product) => {
     if (!userId) {
      setCartItems([]);
      cogoToast.info('로그인해주세요.', { position: 'bottom-left' });

      return;
    }
    let cartItemId = null;
    /*

    const exist = cartItems.find(
      (item) =>
        item.id === product.id  
    );
    */



    const addQty = product.quantity ?? 1; 
    setCartItems((prev) => {
     
      const exist = prev.find(
        /*
        (item) =>
          item.id === product.id 
        */
 
        (item) =>
          item.id === product.id &&
          (item.selectedProductColor ?? null) === (product.selectedProductColor ?? null) &&
          (item.selectedProductSize ?? null) === (product.selectedProductSize ?? null)

      );
      if (exist) {
        cogoToast.info('Product already in cart', { position: 'bottom-left' });
        return prev.map((item) =>
          //item.cartItemId === exist.cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        item.cartItemId === exist.cartItemId ? { ...item, quantity: item.quantity} : item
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


    const exist = cartItems.find(
      (item) =>
        item.id === product.id &&
        (item.selectedProductColor ?? null) === (product.selectedProductColor ?? null) &&
        (item.selectedProductSize ?? null) === (product.selectedProductSize ?? null)
    );
    if (exist) {
      //START 기존 항목 수량 변경
      for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === product.id && cartItems[i].selectedProductColor === product.selectedProductColor && cartItems[i].selectedProductSize === product.selectedProductSize) {

          if(cartItems[i].quantity > 1){

          }
          const sendData = {
            ...cartItems[i], // 기존 상태

            quantity: (cartItems[i].quantity ?? 0) + 1,
            cartItemId: cartItems[i].cartItemId,
            userId,
            id : product.id,  
            selectedProductColor:cartItems[i].selectedProductColor,
            selectedProductSize:cartItems[i].selectedProductSize                   
          }
          cartItemId = cartItems[i].cartItemId;

          product.quantity = sendData.quantity;

          console.log("기존 항목 수량 변경 sendData :: ", sendData);
          const responseJsonObject = await cartApi.cartModifyCartItem(sendData);
          break          
        }
      }
      //END 기존 항목 수량 변경  
    }
    else{
      //START 신규 등록
      const sendData = {
          ...product, // 기존 상태
          id: product.id,
          userId,
          quantity: product.quantity ?? 1
      }; 
      console.log("신규 등록 sendData :: ", sendData);
      const responseJsonObject = await cartApi.cartWriteAction(sendData);
      cartItemId = responseJsonObject.data;
      product.cartItemId = cartItemId;
      //END 신규 등록      
    }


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
          //const responseJsonObject = await cartApi.cartModifyCartItem(sendData);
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
    const responseJsonObject = await cartApi.cartDeleteUserId(userId);
    console.log("deleteAllFromCart responseJsonObject :: ", responseJsonObject);
    //END 백엔드 삭제 호출    
    setCartItems([]);
    cogoToast.error('Cart cleared', { position: 'bottom-left' });
  };

  return { cartItems, addToCart, decreaseCart, deleteFromCart, deleteAllFromCart };
};
