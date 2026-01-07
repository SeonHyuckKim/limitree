// ========================================
// useOrders Hook
// ========================================
// 주문 상태를 관리하고 백엔드와 동기화하는 커스텀 훅
// useCart 패턴과 동일하게 구현

import { useEffect, useState } from 'react';
import cogoToast from 'cogo-toast';
import * as orderApi from '../api/orderApi';

export const useOrders = (initialOrders = []) => {
  // ========================================
  // State: 주문 목록
  // ========================================
  const [orders, setOrders] = useState(initialOrders);

  // ========================================
  // Effect: 컴포넌트 마운트 시 주문 목록 불러오기
  // ========================================
  // useCart와 동일한 패턴으로 백엔드에서 데이터를 가져옵니다
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // 백엔드에서 사용자의 주문 목록 조회
        const responseJsonObject = await orderApi.orderList('guard1');

        // 응답 성공 시 상태 업데이트
        if (responseJsonObject.status === 1) {
          const data = responseJsonObject.data;
          console.log('주문 목록 불러오기 성공:', data);
          setOrders(data);
        } else {
          console.log('주문 목록이 비어있거나 오류 발생');
        }
      } catch (error) {
        console.error('주문 목록 불러오기 실패:', error);
      }
    };

    fetchOrders();
  }, []); // 빈 배열: 컴포넌트 마운트 시 한 번만 실행

  // ========================================
  // 주문 추가 (주문 생성)
  // ========================================
  // Checkout 페이지에서 호출되어 새 주문을 생성합니다
  const addOrder = async (orderData) => {
    try {
      // 백엔드에 주문 생성 요청
      const sendData = {
        ...orderData,
        userId: 'guard1', // 실제로는 로그인한 사용자 ID 사용
        createdAt: new Date().toISOString(), // 주문 생성 시간
      };

      console.log('주문 생성 요청:', sendData);
      const responseJsonObject = await orderApi.orderCreate(sendData);

      // 응답 성공 시
      if (responseJsonObject.status === 1) {
        const newOrder = responseJsonObject.data;

        // 로컬 상태 업데이트 (UI 즉시 반영)
        setOrders((prev) => [...prev, newOrder]);

        cogoToast.success('주문이 완료되었습니다!', { position: 'bottom-left' });
        return newOrder; // 생성된 주문 반환
      } else {
        cogoToast.error('주문 실패: ' + (responseJsonObject.msg ?? '알 수 없는 오류'), {
          position: 'bottom-left',
        });
        return null;
      }
    } catch (error) {
      console.error('주문 생성 실패:', error);
      cogoToast.error('주문 중 오류가 발생했습니다', { position: 'bottom-left' });
      return null;
    }
  };

  // ========================================
  // 주문 취소 (삭제)
  // ========================================
  // 특정 주문을 취소하고 목록에서 제거합니다
  const deleteOrder = async (orderId) => {
    try {
      // 백엔드에 주문 취소 요청
      const responseJsonObject = await orderApi.orderCancel(orderId);

      // 응답 성공 시
      if (responseJsonObject.status === 1) {
        // 로컬 상태에서 해당 주문 제거
        setOrders((prev) => prev.filter((order) => order.orderId !== orderId));
        cogoToast.info('주문이 취소되었습니다', { position: 'bottom-left' });
      } else {
        cogoToast.error('주문 취소 실패', { position: 'bottom-left' });
      }
    } catch (error) {
      console.error('주문 취소 실패:', error);
      cogoToast.error('주문 취소 중 오류가 발생했습니다', { position: 'bottom-left' });
    }
  };

  // ========================================
  // 모든 주문 삭제 (개발/테스트용)
  // ========================================
  // 사용자의 모든 주문을 삭제합니다
  const deleteAllOrders = async () => {
    try {
      // 백엔드에 모든 주문 삭제 요청
      const responseJsonObject = await orderApi.orderDeleteAll('guard1');

      // 응답 성공 시
      if (responseJsonObject.status === 1) {
        // 로컬 상태 초기화
        setOrders([]);
        cogoToast.info('모든 주문이 삭제되었습니다', { position: 'bottom-left' });
      }
    } catch (error) {
      console.error('주문 전체 삭제 실패:', error);
      cogoToast.error('주문 삭제 중 오류가 발생했습니다', { position: 'bottom-left' });
    }
  };

  // ========================================
  // 반환값: 주문 상태 및 함수들
  // ========================================
  // Context를 통해 전역에서 사용 가능
  return { orders, setOrders, addOrder, deleteOrder, deleteAllOrders };
};
