import { useNavigate } from 'react-router-dom';
import { Fragment, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { getDiscountPrice } from '../../helpers/product';
import { ShopGlobalCommonContext } from '../../App';

const Checkout = () => {
  const navigate = useNavigate();
  let cartTotalPrice = 0;
  let { pathname } = useLocation();
  /* ===============================
    Context 사용
  =============================== */
  const { cartItems, currency, deleteAllFromCartHandler } = useContext(ShopGlobalCommonContext);
  /* ===============================
    placeOrderHandler 사용
  =============================== */
  const placeOrderHandler = () => {
    if (!cartItems || cartItems.length === 0) return;

    // 여기서 결제 API 호출

    // 1️⃣ 장바구니 비우기
    deleteAllFromCartHandler();

    // 2️⃣ 주문완료 페이지로 이동
    navigate(process.env.PUBLIC_URL + '/order-complete');
  };

  return (
    <Fragment>
      <SEO titleTemplate="Checkout" description="Checkout page" />

      <LayoutOne headerTop="visible">
        {/* breadcrumb */}
        <Breadcrumb
          pages={[
            { label: 'Home', path: process.env.PUBLIC_URL + '/' },
            { label: 'Checkout', path: process.env.PUBLIC_URL + pathname },
          ]}
        />

        <div className="checkout-area pt-95 pb-100">
          <div className="container">
            {cartItems && cartItems.length > 0 ? (
              <div className="row">
                {/* ================= LEFT ================= */}
                <div className="col-lg-7">
                  <div className="billing-info-wrap">
                    <h3>Billing Details</h3>

                    <div className="row">
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>First Name</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>Last Name</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>Company Name</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="billing-select mb-20">
                          <label>Country</label>
                          <select>
                            <option>Select a country</option>
                            <option>Bangladesh</option>
                            <option>Albania</option>
                            <option>Belgium</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>Street Address</label>
                          <input
                            className="billing-address"
                            placeholder="House number and street name"
                            type="text"
                          />
                          <input placeholder="Apartment, suite, unit etc." type="text" />
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>Town / City</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>State</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>Zip</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>Phone</label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>Email Address</label>
                          <input type="text" />
                        </div>
                      </div>
                    </div>

                    <div className="checkout-account mb-50">
                      <input type="checkbox" />
                      <span>Create an account?</span>
                    </div>

                    <div className="checkout-account-toggle open-toggle mb-30">
                      <input placeholder="Email address" type="email" />
                      <input placeholder="Password" type="password" />
                      <button className="btn-hover checkout-btn">Register</button>
                    </div>

                    <div className="additional-info-wrap">
                      <h4>Additional information</h4>
                      <div className="additional-info">
                        <label>Order notes</label>
                        <textarea placeholder="Notes about your order." />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ================= RIGHT ================= */}
                <div className="col-lg-5">
                  <div className="your-order-area">
                    <h3>Your order</h3>

                    <div className="your-order-wrap gray-bg-4">
                      <div className="your-order-product-info">
                        <div className="your-order-top">
                          <ul>
                            <li>Product</li>
                            <li>Total</li>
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
                                    {cartItem.name} X {cartItem.quantity}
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
                            <li className="your-order-shipping">Shipping</li>
                            <li>Free shipping</li>
                          </ul>
                        </div>

                        <div className="your-order-total">
                          <ul>
                            <li className="order-total">Total</li>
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
                                  Direct Bank Transfer
                                </a>
                              </h4>
                            </div>
                            <div id="method1" className="panel-collapse collapse">
                              <div className="panel-body">
                                <p>Make your payment directly into our bank account.</p>
                              </div>
                            </div>
                          </div>

                          <div className="panel panel-default">
                            <div className="panel-heading">
                              <h4 className="panel-title">
                                <a className="collapsed" data-bs-toggle="collapse" href="#method2">
                                  Cash on Delivery
                                </a>
                              </h4>
                            </div>
                            <div id="method2" className="panel-collapse collapse">
                              <div className="panel-body">
                                <p>Pay with cash upon delivery.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="place-order mt-25">
                        <button className="btn-hover" type="button" onClick={placeOrderHandler}>
                          Place Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row">
                <div className="col-lg-12 text-center">
                  <h3>No items found in cart</h3>
                  <Link to={process.env.PUBLIC_URL + '/shop-grid-standard'}>Shop Now</Link>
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
