import { Fragment, useContext, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import { ShopGlobalCommonContext } from "../../App";
import { formatPrice } from "../../helpers/price";

const STORAGE_KEY = "lastOrder";

const safeJsonParse = (value) => {
  try {
    return JSON.parse(value);
  } catch (e) {
    return null;
  }
};

const OrderComplete = () => {
  const { t } = useTranslation();
  const location = useLocation();

  // ===============================
  // ✅ Context
  // ===============================
  const { orders, cartItems, currency } = useContext(ShopGlobalCommonContext);

  // ===============================
  // ✅ 첫 렌더부터 "복원"해서 첫 주문 로딩 문제 방지
  // - 1) location.state
  // - 2) sessionStorage(lastOrder)
  // ===============================
  const [currentOrder, setCurrentOrder] = useState(() => {
    if (location?.state) return location.state;

    const saved = sessionStorage.getItem(STORAGE_KEY);
    const parsed = saved ? safeJsonParse(saved) : null;
    return parsed ?? null;
  });

  useEffect(() => {
    // 1) location.state가 있으면 최우선 (주문 성공 직후 navigate로 넘어온 값)
    if (location?.state) {
      setCurrentOrder(location.state);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(location.state));
      return;
    }

    // 2) orders가 있으면 마지막 주문 사용
    if (orders && orders.length > 0) {
      const last = orders[orders.length - 1];
      setCurrentOrder(last);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(last));
      return;
    }

    // 3) orders가 없으면 cartItems 기반 임시 주문
    if (cartItems && cartItems.length > 0) {
      const temp = { cartItems, currency };
      setCurrentOrder(temp);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(temp));
      return;
    }

    // 4) 마지막 방어: storage 재확인
    const saved = sessionStorage.getItem(STORAGE_KEY);
    const parsed = saved ? safeJsonParse(saved) : null;
    if (parsed) {
      setCurrentOrder(parsed);
      return;
    }

    setCurrentOrder(null);
  }, [location?.state, orders, cartItems, currency]);

  // ===============================
  // ✅ items / currency 결정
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
  // ✅ 주문 총액 계산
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
                    {items.map((item, idx) => {
                      const price = Number(item.price ?? 0);
                      const qty = Number(item.quantity ?? 1);

                      const discountedPrice =
                        item.discount != null
                          ? price * (1 - Number(item.discount) / 100)
                          : price;

                      const itemName =
                        item.name ??
                        item.product?.name ??
                        `Product #${item.productId ?? item.product?.id ?? ""}`;

                      // ✅ key 안정화: 혹시 다 없으면 idx라도 붙임(경고 방지)
                      const key =
                        item.cartItemId ??
                        item.orderItemId ??
                        item.productId ??
                        item.product?.id ??
                        `${itemName}-${idx}`;

                      return (
                        <li key={key} className="fs-6">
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
