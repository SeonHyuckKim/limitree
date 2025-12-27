import { useNavigate } from 'react-router-dom';
import { Fragment, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { getDiscountPrice } from '../../helpers/product';
import { ShopGlobalCommonContext } from '../../App';

const Checkout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  let cartTotalPrice = 0;
  let { pathname } = useLocation();

  const { cartItems, currency, deleteAllFromCartHandler } = useContext(ShopGlobalCommonContext);

  const placeOrderHandler = () => {
    if (!cartItems || cartItems.length === 0) return;

    deleteAllFromCartHandler();
    navigate(process.env.PUBLIC_URL + '/order-complete');
  };

  return (
    <Fragment>
      <SEO titleTemplate={t('checkout.title')} description={t('checkout.description')} />

      <LayoutOne headerTop="visible">
        <Breadcrumb
          pages={[
            { label: t('breadcrumb.home'), path: process.env.PUBLIC_URL + '/' },
            {
              label: t('breadcrumb.checkout'),
              path: process.env.PUBLIC_URL + pathname,
            },
          ]}
        />

        <div className="checkout-area pt-95 pb-100">
          <div className="container">
            {cartItems && cartItems.length > 0 ? (
              <div className="row">
                {/* ================= LEFT ================= */}
                <div className="col-lg-7">
                  <div className="billing-info-wrap">
                    <h3>{t('checkout.billing_details')}</h3>

                    <div className="row">
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.first_name')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.last_name')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.company_name')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-select mb-20">
                          <label>{t('checkout.country')}</label>
                          <select>
                            <option>{t('checkout.select_country')}</option>
                            <option>Bangladesh</option>
                            <option>Albania</option>
                            <option>Belgium</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.street_address')}</label>
                          <input
                            className="billing-address"
                            placeholder={t('checkout.address_line_1')}
                            type="text"
                          />
                          <input placeholder={t('checkout.address_line_2')} type="text" />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.city')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.state')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.zip')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.phone')}</label>
                          <input type="text" />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.email')}</label>
                          <input type="text" />
                        </div>
                      </div>
                    </div>

                    <div className="checkout-account mb-50">
                      <input type="checkbox" />
                      <span>{t('checkout.create_account')}</span>
                    </div>

                    <div className="checkout-account-toggle open-toggle mb-30">
                      <input placeholder={t('checkout.email')} type="email" />
                      <input placeholder={t('checkout.password')} type="password" />
                      <button className="btn-hover checkout-btn">{t('checkout.register')}</button>
                    </div>

                    <div className="additional-info-wrap">
                      <h4>{t('checkout.additional_info')}</h4>
                      <div className="additional-info">
                        <label>{t('checkout.order_notes')}</label>
                        <textarea placeholder={t('checkout.order_notes_placeholder')} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ================= RIGHT ================= */}
                <div className="col-lg-5">
                  <div className="your-order-area">
                    <h3>{t('checkout.your_order')}</h3>

                    <div className="your-order-wrap gray-bg-4">
                      <div className="your-order-product-info">
                        <div className="your-order-top">
                          <ul>
                            <li>{t('checkout.product')}</li>
                            <li>{t('checkout.total')}</li>
                          </ul>
                        </div>

                        <div className="your-order-middle">
                          <ul>
                            {cartItems.map((cartItem) => {
                              const discountedPrice = getDiscountPrice(
                                cartItem.price,
                                cartItem.discount
                              );

                              const finalProductPrice = (
                                cartItem.price * currency.currencyRate
                              ).toFixed(2);

                              const finalDiscountedPrice = discountedPrice
                                ? (discountedPrice * currency.currencyRate).toFixed(2)
                                : null;

                              discountedPrice
                                ? (cartTotalPrice += finalDiscountedPrice * cartItem.quantity)
                                : (cartTotalPrice += finalProductPrice * cartItem.quantity);

                              return (
                                <li key={cartItem.cartItemId}>
                                  <span className="order-middle-left">
                                    {cartItem.name} × {cartItem.quantity}
                                  </span>
                                  <span className="order-price">
                                    {discountedPrice
                                      ? currency.currencySymbol +
                                        (finalDiscountedPrice * cartItem.quantity).toFixed(2)
                                      : currency.currencySymbol +
                                        (finalProductPrice * cartItem.quantity).toFixed(2)}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="your-order-bottom">
                          <ul>
                            <li className="your-order-shipping">{t('checkout.shipping')}</li>
                            <li>{t('checkout.free_shipping')}</li>
                          </ul>
                        </div>

                        <div className="your-order-total">
                          <ul>
                            <li className="order-total">{t('checkout.total')}</li>
                            <li>{currency.currencySymbol + cartTotalPrice.toFixed(2)}</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="payment-method">
                      <div className="payment-accordion element-mrg">
                        <div className="panel-group" id="accordion">
                          <div className="panel panel-default">
                            <div className="panel-heading">
                              <h4 className="panel-title">
                                <a className="collapsed" data-bs-toggle="collapse" href="#method1">
                                  {t('checkout.bank_transfer')}
                                </a>
                              </h4>
                            </div>
                            <div id="method1" className="panel-collapse collapse">
                              <div className="panel-body">
                                <p>{t('checkout.bank_transfer_desc')}</p>
                              </div>
                            </div>
                          </div>

                          <div className="panel panel-default">
                            <div className="panel-heading">
                              <h4 className="panel-title">
                                <a className="collapsed" data-bs-toggle="collapse" href="#method2">
                                  {t('checkout.cod')}
                                </a>
                              </h4>
                            </div>
                            <div id="method2" className="panel-collapse collapse">
                              <div className="panel-body">
                                <p>{t('checkout.cod_desc')}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="place-order mt-25">
                        <button className="btn-hover" type="button" onClick={placeOrderHandler}>
                          {t('checkout.place_order')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row">
                <div className="col-lg-12 text-center">
                  <h3>{t('checkout.empty_cart')}</h3>
                  <Link to={process.env.PUBLIC_URL + '/shop-grid-standard'}>
                    {t('checkout.shop_now')}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default Checkout;
