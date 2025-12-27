import { Fragment, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import { ShopGlobalCommonContext } from '../../App';
import { formatPrice } from '../../helpers/price';

const OrderComplete = () => {
  const { t } = useTranslation();

  // ===============================
  // ✅ Context
  // ===============================
  const { orders, cartItems, currency } = useContext(ShopGlobalCommonContext);

  const [currentOrder, setCurrentOrder] = useState(null);

  useEffect(() => {
    if (orders && orders.length > 0) {
      setCurrentOrder(orders[orders.length - 1]);
    } else if (cartItems && cartItems.length > 0) {
      setCurrentOrder({ cartItems, currency });
    }
  }, [orders, cartItems, currency]);

  // 로딩 상태
  if (!currentOrder) {
    return (
      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100 text-center">
          <h2>{t('order.loading')}</h2>
        </div>
      </LayoutOne>
    );
  }

  // ===============================
  // ✅ 주문 총액
  // ===============================
  const orderTotal = currentOrder.cartItems.reduce((total, item) => {
    const price = item.discount ? item.price * (1 - item.discount / 100) : item.price;

    return total + price * currentOrder.currency.currencyRate * item.quantity;
  }, 0);

  return (
    <Fragment>
      <SEO
        titleTemplate={t('order.complete_title')}
        description={t('order.complete_description')}
      />

      <LayoutOne headerTop="visible">
        <div className="checkout-area pt-90 pb-100">
          <div className="container">
            <div className="checkout-wrapper">
              {/* ===== 주문 완료 메시지 ===== */}
              <div className="checkout-success text-center">
                <div className="checkout-success-content">
                  <h2>{t('order.thank_you')}</h2>
                  <p>{t('order.success_message')}</p>

                  <h4 className="mt-20 fs-4">
                    {t('order.total')}:{' '}
                    <span>{formatPrice(orderTotal, currentOrder.currency)}</span>
                  </h4>

                  <div className="checkout-success-btn mt-30">
                    <Link to={process.env.PUBLIC_URL + '/shop-grid-standard'}>
                      {t('order.continue_shopping')}
                    </Link>
                  </div>
                </div>
              </div>

              {/* ===== 주문 요약 ===== */}
              {currentOrder.cartItems.length > 0 && (
                <div className="order-summary mt-50 text-center">
                  <h4>{t('order.summary')}</h4>

                  <ul className="text-start d-inline-block mt-20">
                    {currentOrder.cartItems.map((item) => {
                      const discountedPrice = item.discount
                        ? item.price * (1 - item.discount / 100)
                        : item.price;

                      return (
                        <li key={item.cartItemId} className="fs-6">
                          {item.name} × {item.quantity}
                          <span className="mx-2">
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
