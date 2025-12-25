import { useState } from 'react';

export const useOrders = (initialOrders = []) => {
  const [orders, setOrders] = useState(initialOrders);

  // 🔹 주문 추가
  const addOrder = (order) => {
    setOrders((prev) => [...prev, order]);
  };

  // 🔹 주문 삭제
  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  // 🔹 모든 주문 초기화
  const deleteAllOrders = () => {
    setOrders([]);
  };

  return { orders, setOrders, addOrder, deleteOrder, deleteAllOrders };
};
