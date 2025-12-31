// ========================================
// 백엔드 서버 URL 설정
// ========================================
const BACKEND_SERVER = 'http://localhost:8080';

// ========================================
// localStorage 헬퍼 함수
// ========================================
const ORDERS_STORAGE_KEY = 'orders_data';

const getOrdersFromStorage = () => {
  const orders = localStorage.getItem(ORDERS_STORAGE_KEY);
  return orders ? JSON.parse(orders) : [];
};

const saveOrdersToStorage = (orders) => {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
};

const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// ========================================
// 주문 생성 API
// ========================================
// 체크아웃 시 호출되어 새로운 주문을 생성합니다.
// @param {Object} sendJsonObject - 주문 데이터 (cartItems, currency, userId 등)
// @returns {Object} - 서버 응답 객체 (status, data, message)
export const orderCreate = async (sendJsonObject) => {
  // localStorage를 사용한 로컬 저장 (백엔드 없이 테스트용)
  return new Promise((resolve) => {
    setTimeout(() => {
      const orders = getOrdersFromStorage();

      const newOrder = {
        orderId: generateUUID(),
        userId: sendJsonObject.userId,
        cartItems: sendJsonObject.cartItems,
        currency: sendJsonObject.currency,
        createdAt: sendJsonObject.createdAt,
        //item:images.product.item
      };

      orders.push(newOrder);
      saveOrdersToStorage(orders);

      resolve({
        status: 1,
        data: newOrder,
        message: '주문이 성공적으로 생성되었습니다',
      });
    }, 500);
  });

  // 실제 백엔드 API 호출 (나중에 사용)
  // const response = await fetch(`${BACKEND_SERVER}/order`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(sendJsonObject),
  // });
  // const resultJsonObject = await response.json();
  // return resultJsonObject;
};

// ========================================
// 주문 목록 조회 API
// ========================================
// 특정 사용자의 모든 주문 목록을 가져옵니다.
// @param {string} userId - 사용자 ID
// @returns {Object} - 서버 응답 객체 (status, data: 주문 배열)
export const orderList = async (userId) => {
  // localStorage를 사용한 로컬 조회
  return new Promise((resolve) => {
    setTimeout(() => {
      const orders = getOrdersFromStorage();
      const userOrders = orders.filter(order => order.userId === userId);

      resolve({
        status: 1,
        data: userOrders,
        message: '주문 목록 조회 성공',
      });
    }, 300);
  });

  // 실제 백엔드 API 호출 (나중에 사용)
  // const response = await fetch(`${BACKEND_SERVER}/orders/${userId}`);
  // const responseJsonObject = await response.json();
  // return responseJsonObject;
};

// ========================================
// 주문 상세 조회 API
// ========================================
// 특정 주문의 상세 정보를 가져옵니다.
// @param {string} orderId - 주문 ID
// @returns {Object} - 서버 응답 객체 (status, data: 주문 상세 정보)
export const orderDetail = async (orderId) => {
  // localStorage를 사용한 로컬 조회
  return new Promise((resolve) => {
    setTimeout(() => {
      const orders = getOrdersFromStorage();
      const order = orders.find(order => order.orderId === orderId);

      if (order) {
        resolve({
          status: 1,
          data: order,
          message: '주문 조회 성공',
        });
      } else {
        resolve({
          status: 0,
          data: null,
          message: '주문을 찾을 수 없습니다',
        });
      }
    }, 300);
  });

  // 실제 백엔드 API 호출 (나중에 사용)
  // const response = await fetch(`${BACKEND_SERVER}/order/${orderId}`);
  // const responseJsonObject = await response.json();
  // return responseJsonObject;
};

// ========================================
// 주문 취소 API
// ========================================
// 특정 주문을 취소합니다.
// @param {string} orderId - 취소할 주문 ID
// @returns {Object} - 서버 응답 객체 (status, message)
export const orderCancel = async (orderId) => {
  // localStorage를 사용한 로컬 삭제
  return new Promise((resolve) => {
    setTimeout(() => {
      const orders = getOrdersFromStorage();
      const updatedOrders = orders.filter(order => order.orderId !== orderId);
      saveOrdersToStorage(updatedOrders);

      resolve({
        status: 1,
        message: '주문이 취소되었습니다',
      });
    }, 300);
  });

  // 실제 백엔드 API 호출 (나중에 사용)
  // const response = await fetch(`${BACKEND_SERVER}/order/${orderId}`, {
  //   method: 'DELETE',
  // });
  // const responseJsonObject = await response.json();
  // return responseJsonObject;
};

// ========================================
// 모든 주문 삭제 API (개발/테스트용)
// ========================================
// 특정 사용자의 모든 주문을 삭제합니다.
// @param {string} userId - 사용자 ID
// @returns {Object} - 서버 응답 객체 (status, message)
export const orderDeleteAll = async (userId) => {
  // localStorage를 사용한 로컬 삭제
  return new Promise((resolve) => {
    setTimeout(() => {
      const orders = getOrdersFromStorage();
      const updatedOrders = orders.filter(order => order.userId !== userId);
      saveOrdersToStorage(updatedOrders);

      resolve({
        status: 1,
        message: '모든 주문이 삭제되었습니다',
      });
    }, 300);
  });

  // 실제 백엔드 API 호출 (나중에 사용)
  // const response = await fetch(`${BACKEND_SERVER}/orders/${userId}`, {
  //   method: 'DELETE',
  // });
  // const responseJsonObject = await response.json();
  // return responseJsonObject;
};
