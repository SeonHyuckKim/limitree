// ========================================
// 백엔드 서버 URL 설정
// ========================================
const BACKEND_SERVER = "http://localhost:8080";

// ========================================
// 공통 fetch 헬퍼
// ========================================
async function request(path, options = {}) {
  const res = await fetch(`${BACKEND_SERVER}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  // 백엔드가 항상 JSON 준다는 가정
  const data = await res.json().catch(() => null);
  return data;
}

// ========================================
// 주문 생성 API
// ========================================
export const orderCreate = async (sendJsonObject) => {

  console.log("===== orderCreate 들어온 원본 데이터 =====");
  console.log("sendJsonObject =", sendJsonObject);
  console.log("sendJsonObject.billingInfo =", sendJsonObject?.billingInfo);
  console.log("sendJsonObject.cartItems =", sendJsonObject?.cartItems);

  /**
   * ✅ 핵심: sendJsonObject는 Flone 템플릿 기준으로 보통 cartItems 기반
   * 백엔드는 orderItems([{productId, quantity, selectedProductColor, selectedProductSize}])를 원함
   * -> cartItems를 orderItems로 변환해서 보내야 함
   */

  // 1) cartItems -> orderItems 변환
  console.log("cartItems[0] raw:", sendJsonObject.cartItems?.[0]);
  const orderItems = (sendJsonObject.cartItems || []).map((ci) => {
    // productId 위치는 프로젝트마다 다를 수 있어서 여러 후보를 두고 안전하게 매핑
    const productId =
      ci.id;

    const quantity =
      ci.quantity ??
      ci.qty ??
      ci.cartQuantity ??
      ci.c_qty ??
      1;

    return {
      productId,
      quantity,
      selectedProductColor:
        ci.selectedProductColor ?? ci.color ?? ci.selectedColor ?? null,
      selectedProductSize:
        ci.selectedProductSize ?? ci.size ?? ci.selectedSize ?? null,
      // price는 서버에서 product 가격으로 세팅하므로 프론트에서 보내지 않아도 됨
    };
  });

  const invalid = orderItems.findIndex((it) => !it.productId);
  if (invalid !== -1) {
    console.error("productId 매핑 실패. cartItem=", sendJsonObject.cartItems?.[invalid]);
    throw new Error("productId 매핑 실패: cartItems 구조를 확인하세요.");
  }

  // 2) 백엔드 OrderDto 구조로 payload 구성
  // (billingInfo 구조가 있다면 거기서 꺼내오도록 fallback 처리)
  const payload = {
    customerName: (
      `${sendJsonObject.billingInfo?.firstName ?? sendJsonObject.billingInfo?.fName ?? ""} ` + `${sendJsonObject.billingInfo?.lastName ?? sendJsonObject.billingInfo?.lName ?? ""}`
    ).trim(),

    postalCode:
      sendJsonObject.postalCode ??
      sendJsonObject.billingInfo?.zip ??
      sendJsonObject.billingInfo?.postalCode ??
      "",

    shippingAddress:
      sendJsonObject.shippingAddress ??
      sendJsonObject.billingInfo?.streetAddress ??
      "",

    phoneNumber:
      sendJsonObject.phoneNumber ??
      sendJsonObject.billingInfo?.phone ??
      sendJsonObject.billingInfo?.tel ??
      "",

    orderMemo:
      sendJsonObject.orderMemo ??
      sendJsonObject.billingInfo?.orderNotes ??
      sendJsonObject.billingInfo?.memo ??
      "",

    orderItems,
  };

  if (!payload.customerName || payload.customerName.trim() === "") {
    throw new Error("customerName이 비어있습니다. Checkout 입력값/매핑을 확인하세요.");
  }
  if (!payload.shippingAddress || payload.shippingAddress.trim() === "") {
    throw new Error("shippingAddress가 비어있습니다. Checkout 입력값/매핑을 확인하세요.");
  }
  if (!payload.phoneNumber || payload.phoneNumber.trim() === "") {
    throw new Error("phoneNumber가 비어있습니다. Checkout 입력값/매핑을 확인하세요.");
  }

  // 3) 디버그 로그 (첫 1개만 보면 충분)
  console.log("POST /order payload:", payload);
  console.log("orderItems sample:", payload.orderItems?.[0]);

  // 4) 요청
  return await request("/order", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

// ========================================
// 주문 목록 조회 API (백엔드: 전체 조회만 지원)
// ========================================
export const orderList = async (userId) => {
  // 백엔드는 GET /orders 로 전체 목록만 제공
  // (userId별 조회는 현재 백엔드 설계상 불가능)
  return await request("/orders", { method: "GET" });
};

// ========================================
// 주문 상세 조회 API
// ========================================
export const orderDetail = async (orderId) => {
  return await request(`/order/${orderId}`, { method: "GET" });
};

// ========================================
// 주문 취소(삭제) API
// ========================================
export const orderCancel = async (orderId) => {
  return await request(`/order/${orderId}`, { method: "DELETE" });
};

// ========================================
// 모든 주문 삭제 API
// ========================================
// 백엔드에 이런 API가 없어서 지금은 구현 불가.
// 필요하면 백엔드에 DELETE /orders 같은 걸 추가해야 함.
export const orderDeleteAll = async (userId) => {
  return {
    status: 2,
    msg: "백엔드에 전체 삭제 API가 없습니다. (DELETE /orders 등 추가 필요)",
    data: null,
  };
};
