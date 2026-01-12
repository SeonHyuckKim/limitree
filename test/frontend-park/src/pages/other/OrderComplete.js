import { Fragment, useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import { ShopGlobalCommonContext } from "../../App";
import { formatPrice } from "../../helpers/price";

const OrderComplete = () => {
  const { t } = useTranslation();

  // ===============================
  // ✅ Context
  // ===============================
  const { orders, cartItems, currency } = useContext(ShopGlobalCommonContext);

  const [currentOrder, setCurrentOrder] = useState(null);

  useEffect(() => {
    // 1) orders가 있으면 마지막 주문 사용 (백엔드 응답 기반일 가능성)
    if (orders && orders.length > 0) {
      setCurrentOrder(orders[orders.length - 1]);
      return;
    }

    // 2) orders가 없으면 cartItems 기반으로 임시 주문 구성 (템플릿 흐름)
    if (cartItems && cartItems.length > 0) {
      setCurrentOrder({ cartItems, currency });
      return;
    }

    // 3) 둘 다 없으면 null 유지 (로딩/안내 화면)
    setCurrentOrder(null);
  }, [orders, cartItems, currency]);

  // ===============================
  // ✅ OrderComplete에서 사용할 아이템/통화 결정
  // - 템플릿: cartItems
  // - 백엔드: orderItems
  // ===============================
  const items = useMemo(() => {
    if (!currentOrder) return [];
    return currentOrder.cartItems ?? currentOrder.orderItems ?? [];
  }, [currentOrder]);

  const cur = useMemo(() => {
    if (!currentOrder) return currency;
    return currentOrder.currency ?? currency;
  }, [currentOrder, currency]);

  // ===============================
  // ✅ 로딩/안내 상태
  // ===============================
  if (!currentOrder) {
    return (
      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100 text-center">
          <h2>{t("order.loading")}</h2>
        </div>
      </LayoutOne>
    );
  }

  // currentOrder는 있는데 items가 없으면(새로고침/데이터 전달 실패 등) 안전 처리
  if (!items || items.length === 0) {
    return (
      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100 text-center">
          <h2>{t("order.loading")}</h2>
          <p style={{ marginTop: 12 }}>
            {t("order.success_message")}
            <br />
            (주문 정보가 없어서 요약을 표시할 수 없습니다)
          </p>
          <div style={{ marginTop: 20 }}>
            <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
              {t("order.continue_shopping")}
            </Link>
          </div>
        </div>
      </LayoutOne>
    );
  }

  // ===============================
  // ✅ 주문 총액 계산 (cartItems / orderItems 모두 대응)
  // - cartItems: discount 있을 수 있음
  // - orderItems(백엔드): price가 주문 당시 가격일 가능성이 큼
  // ===============================
  const orderTotal = items.reduce((total, item) => {
    const price = Number(item.price ?? 0);
    const qty = Number(item.quantity ?? 1);

    // cartItems일 때만 discount 반영(없으면 그대로)
    const discountedPrice =
      item.discount != null
        ? price * (1 - Number(item.discount) / 100)
        : price;

    const rate = Number(cur?.currencyRate ?? 1);

    return total + discountedPrice * rate * qty;
  }, 0);

  return (
    <Fragment>
      <SEO
        titleTemplate={t("order.complete_title")}
        description={t("order.complete_description")}
      />

      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100">
          <div className="container">
            <div className="checkout-wrapper">
              {/* ===== 주문 완료 메시지 ===== */}
              <div className="checkout-success text-center">
                <div className="checkout-success-content">
                  <h2>{t("order.thank_you")}</h2>
                  <p>{t("order.success_message")}</p>

                  <h4 className="mt-20 fs-4">
                    {t("order.total")}:{" "}
                    <span>{formatPrice(orderTotal, cur)}</span>
                  </h4>

                  <div className="checkout-success-btn mt-30">
                    <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                      {t("order.continue_shopping")}
                    </Link>
                  </div>
                </div>
              </div>

              {/* ===== 주문 요약 ===== */}
              {items.length > 0 && (
                <div className="order-summary mt-50 text-center">
                  <h4>{t("order.summary")}</h4>

                  <ul className="text-start d-inline-block mt-20">
                    {items.map((item) => {
                      const price = Number(item.price ?? 0);
                      const qty = Number(item.quantity ?? 1);

                      const discountedPrice =
                        item.discount != null
                          ? price * (1 - Number(item.discount) / 100)
                          : price;

                      // 이름 필드: cartItems는 name, orderItems는 product 안에 있을 수 있음
                      const itemName =
                        item.name ??
                        item.product?.name ??
                        `Product #${item.productId ?? item.product?.id ?? ""}`;

                      return (
                        <li
                          key={
                            item.cartItemId ??
                            item.orderItemId ??
                            item.productId ??
                            item.product?.id
                          }
                          className="fs-6"
                        >
                          {itemName} × {qty}
                          <span className="mx-2">
                            {formatPrice(
                              discountedPrice * qty * Number(cur?.currencyRate ?? 1),
                              cur
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default OrderComplete;
