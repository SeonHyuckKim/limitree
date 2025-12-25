import { Fragment, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import { ShopGlobalCommonContext } from '../../App';
import { formatPrice } from '../../helpers/price';

const OrderComplete = () => {
  // ===============================
  // ✅ Context에서 orders, cartItems, currency 가져오기
  // ===============================
  const { orders, cartItems, currency } = useContext(ShopGlobalCommonContext);

  // ===============================
  // ✅ 상태: 현재 보여줄 주문
  // ===============================
  const [currentOrder, setCurrentOrder] = useState(null);

  // ===============================
  // ✅ 마운트 시 현재 주문 설정
  // - 여기서는 테스트용으로 가장 최근 주문을 보여줌
  // ===============================
  useEffect(() => {
    if (orders && orders.length > 0) {
      setCurrentOrder(orders[orders.length - 1]); // 가장 최근 주문
    } else if (cartItems && cartItems.length > 0) {
      // 만약 orders가 없으면 cartItems 기준으로 임시 주문 생성
      setCurrentOrder({ cartItems, currency });
    }
  }, [orders, cartItems, currency]);

  // 로딩 상태 처리
  if (!currentOrder) {
    return (
      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100 text-center">
          <h2>Loading order...</h2>
        </div>
      </LayoutOne>
    );
  }

  // ===============================
  // ✅ 주문 총액 계산
  // ===============================
  const orderTotal = currentOrder.cartItems.reduce((total, item) => {
    const price = item.discount ? item.price * (1 - item.discount / 100) : item.price;
    return total + price * currentOrder.currency.currencyRate * item.quantity;
  }, 0);

  return (
    <Fragment>
      <SEO titleTemplate="Order Complete" description="Order completed successfully" />

      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100">
          <div className="container">
            <div className="checkout-wrapper">
              {/* ===== 주문 완료 메시지 ===== */}
              <div className="checkout-success text-center">
                <div className="checkout-success-content">
                  <h2>Thank you for your order!</h2>
                  <p>Your order has been placed successfully.</p>

                  <h4 className="mt-20">
                    Order Total: <span>{formatPrice(orderTotal, currentOrder.currency)}</span>
                  </h4>

                  <div className="checkout-success-btn mt-30">
                    <Link to={process.env.PUBLIC_URL + '/shop-grid-standard'}>
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>

              {/* ===== 주문 요약 ===== */}
              {currentOrder.cartItems.length > 0 && (
                <div className="order-summary mt-50">
                  <h4>Order Summary</h4>

                  <ul>
                    {currentOrder.cartItems.map((item) => {
                      // ✅ 할인 적용 가격 계산
                      const discountedPrice = item.discount
                        ? item.price * (1 - item.discount / 100)
                        : item.price;

                      return (
                        <li key={item.cartItemId}>
                          {item.name} × {item.quantity}
                          <span>
                            {formatPrice(
                              discountedPrice * item.quantity * currentOrder.currency.currencyRate,
                              currentOrder.currency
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
