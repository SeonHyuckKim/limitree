// hooks/useOrders.js
import { useEffect, useMemo, useState } from "react";
import cogoToast from "cogo-toast";
import * as orderApi from "../api/orderApi";

export const useOrders = (userId, initialOrders = []) => {
  const [orders, setOrders] = useState(initialOrders);

  // 주문 목록 불러오기
  useEffect(() => {
    if (!userId) {
      setOrders([]);
      return;
    }

    const fetchOrders = async () => {
      try {
        const responseJsonObject = await orderApi.orderList(userId);

        if (responseJsonObject.status === 1) {
          const data = responseJsonObject.data || [];
          setOrders(data);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("주문 목록 불러오기 실패:", error);
        setOrders([]);
      }
    };

    fetchOrders();
  }, [userId]);

  // ✅ 마지막 주문의 billingInfo를 계산해서 제공 (백엔드 응답 필드 매핑 포함)
  const lastBillingInfo = useMemo(() => {
    if (!orders || orders.length === 0) return null;

    const sorted = [...orders].sort((a, b) => {
      const at = new Date(a.createdAt || 0).getTime();
      const bt = new Date(b.createdAt || 0).getTime();
      if (bt !== at) return bt - at;

      const ao = Number(a.orderId || 0);
      const bo = Number(b.orderId || 0);
      return bo - ao;
    });

    const last = sorted[0];
    if (!last) return null;

    // 1) 만약 billingInfo로 오는 경우(프론트에서 쓰던 형태)
    if (last.billingInfo) return last.billingInfo;

    // 2) ✅ 현재 너 백엔드 응답 형태(customerName, postalCode, shippingAddress, phoneNumber, orderMemo)
    return {
      firstName: last.customerName ?? "",
      lastName: "",
      companyName: "",
      country: "",
      streetAddress:  "",
      addressLine2: "", // 너는 전송에서 제거했으니 과거 상세주소는 저장/복원 불가
      city: "",
      state: "",
      zip:  "",
      phone: last.phoneNumber ?? "",
      email: "",
      orderNotes: last.orderMemo ?? "",
    };
  }, [orders]);

  // 주문 생성
  const addOrder = async (orderData) => {
    try {
      if (!userId) {
        cogoToast.error("로그인이 필요합니다", { position: "bottom-left" });
        return null;
      }

      const sendData = {
        ...orderData,
        userId,
        createdAt: new Date().toISOString(),
      };

      const responseJsonObject = await orderApi.orderCreate(sendData);

      if (responseJsonObject.status === 1) {
        const newOrder = responseJsonObject.data;

        setOrders((prev) => [...prev, newOrder]);
        cogoToast.success("주문이 완료되었습니다!", { position: "bottom-left" });
        return newOrder;
      }

      cogoToast.error(
        "주문 실패: " + (responseJsonObject.msg ?? "알 수 없는 오류"),
        { position: "bottom-left" }
      );
      return null;
    } catch (error) {
      console.error("주문 생성 실패:", error);
      cogoToast.error("주문 중 오류가 발생했습니다", { position: "bottom-left" });
      return null;
    }
  };

  const deleteOrder = async (orderId) => {
    try {
      const responseJsonObject = await orderApi.orderCancel(orderId);
      if (responseJsonObject.status === 1) {
        setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
        cogoToast.info("주문이 취소되었습니다", { position: "bottom-left" });
      } else {
        cogoToast.error("주문 취소 실패", { position: "bottom-left" });
      }
    } catch (error) {
      console.error("주문 취소 실패:", error);
      cogoToast.error("주문 취소 중 오류가 발생했습니다", { position: "bottom-left" });
    }
  };

  const deleteAllOrders = async () => {
    try {
      const responseJsonObject = await orderApi.orderDeleteAll(userId);
      if (responseJsonObject.status === 1) {
        setOrders([]);
        cogoToast.info("모든 주문이 삭제되었습니다", { position: "bottom-left" });
      }
    } catch (error) {
      console.error("주문 전체 삭제 실패:", error);
      cogoToast.error("주문 삭제 중 오류가 발생했습니다", { position: "bottom-left" });
    }
  };

  return { orders, setOrders, addOrder, deleteOrder, deleteAllOrders, lastBillingInfo };
};
