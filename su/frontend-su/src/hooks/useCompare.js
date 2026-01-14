import { useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import { useUserContext } from '../context/UserContext';
import * as compareApi from '../api/compareApi';

export const useCompare = (initialCompare = []) => {
  const { loginUser } = useUserContext();
  const userId = loginUser?.userId;
  const [compareItems, setCompareItems] = useState(initialCompare);

  const addToCompare = async(product) => {
    
    if (!userId) {
      cogoToast.error('로그인이 필요합니다.',{position: 'bottom-left'});
      return;
    }
    
    if (compareItems.length>=4) {
      cogoToast.error('You can compare up to 4 items.',{position:'bottom-left'});
      return;
    }

    setCompareItems((prev) => {
      if (prev.find((item) => item.id === product.id)) { // find() 로 돌려서 해당 같은 product.id를 찾으면 비교 종료한다. 
        cogoToast.info('Product already in compare', { position: 'bottom-left' });
        return prev; // 해당하는 같은 제품이 있을 경우 기존의 cartItems 반환. 
      }
      cogoToast.success('Added to compare', { position: 'bottom-left' });
      return [...prev, product]; // 해당하는 제품이 cartItems에 없는경우 기존 배열에 해당 제품을 추가하여 반환. 
    });
  

  const exist = compareItems.find(item =>item.id ===product.id );
  if (!exist) {
    const sendData ={
      ...product,
      userId:userId,
      productId:product.id,
      compareItemId:null
    };
    console.log('전송할 데이터: ',sendData);
    const responseJsonObject = await compareApi.addToCompareAction(sendData);
    console.log("CompareAdd: ",responseJsonObject);
  }
};

//compare 목록 불러오기
useEffect(()=>{
  if (!userId) {
    setCompareItems([]);
    return;
  }
  const fetchCompare = async ()=>{
    const responseJsonObject = await compareApi.compareList(userId);
    console.log('Compare API Response:', responseJsonObject);
    if (responseJsonObject.status ===1) {
      const data = responseJsonObject.data;
      console.log('Compare data:', data);
      const normalized = data.map(item =>({
        ...item.productDto,
        compareItemId:item.compareItemId

      }));
      console.log('Normalized items:', normalized);
      setCompareItems(normalized);
    }
  };
  fetchCompare();
},[userId]);


  const deleteFromCompare = async(product) => {
    const productId = typeof product === 'object' ? product.id : product;
    console.log('추출된 productId: ',productId);

    //compareItemId 찾기
    const targetItem = compareItems.find(item => item.id === productId);
      console.log('targetItem:', targetItem);
    if(!targetItem){
      console.log('해당 상품을 찾을 수 없습니다.');
      return;
    }
    const compareId = targetItem.compareItemId;

    const responseJsonObject = await compareApi.compareDeleteCompareId(compareId);
    console.log("Delete CompareItemId: ",compareId);
    
    if(responseJsonObject.status ===1){
    setCompareItems((prev) => prev.filter((item) => item.id !== productId)); // 삭제할 상품과 다른 상품들을 한해서 새로운 배열 생성. 
    }
  };

  

  const deleteAllFromCompare = async() => {
    await compareApi.compareDeleteByUserId(userId);
    setCompareItems([]);
    cogoToast.error('Compare list cleared', { position: 'bottom-left' });
  };

  return { compareItems, addToCompare, deleteFromCompare, deleteAllFromCompare };
};