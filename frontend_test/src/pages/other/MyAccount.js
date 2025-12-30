// ========================================
// MyAccount 페이지
// ========================================
// 사용자 계정 정보 및 주문 내역을 관리하는 페이지

import { Fragment, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import Accordion from 'react-bootstrap/Accordion';
import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { ShopGlobalCommonContext } from '../../App';
import { formatPrice } from '../../helpers/price';

const MyAccount = () => {
  let { pathname } = useLocation();

  // ========================================
  // Context에서 주문 목록 가져오기
  // ========================================
  // useOrders 훅이 자동으로 백엔드에서 데이터를 불러옴
  const { orders, currency, deleteOrder } = useContext(ShopGlobalCommonContext);

  return (
    <Fragment>
      <SEO
        titleTemplate="My Account"
        description="My Account page of flone react minimalist eCommerce template."
      />
      <LayoutOne headerTop="visible">
        {/* breadcrumb */}
        <Breadcrumb 
          pages={[
            {label: "Home", path: process.env.PUBLIC_URL + "/" },
            {label: "My Account", path: process.env.PUBLIC_URL + pathname }
          ]} 
        />
        
        <div className="myaccount-area pb-80 pt-100">
          <div className="container">
            <div className="row">
              <div className="ms-auto me-auto col-lg-9">
                <div className="myaccount-wrapper">
                  <Accordion defaultActiveKey="0">
                    <Accordion.Item eventKey="0" className="single-my-account mb-20">
                      <Accordion.Header className="panel-heading">
                        <span>1 .</span> Edit your account information{" "}
                      </Accordion.Header>
                      <Accordion.Body>
                          <div className="myaccount-info-wrapper">
                            <div className="account-info-wrapper">
                              <h4>My Account Information</h4>
                              <h5>Your Personal Details</h5>
                            </div>
                            <div className="row">
                              <div className="col-lg-6 col-md-6">
                                <div className="billing-info">
                                  <label>First Name</label>
                                  <input type="text" />
                                </div>
                              </div>
                              <div className="col-lg-6 col-md-6">
                                <div className="billing-info">
                                  <label>Last Name</label>
                                  <input type="text" />
                                </div>
                              </div>
                              <div className="col-lg-12 col-md-12">
                                <div className="billing-info">
                                  <label>Email Address</label>
                                  <input type="email" />
                                </div>
                              </div>
                              <div className="col-lg-6 col-md-6">
                                <div className="billing-info">
                                  <label>Telephone</label>
                                  <input type="text" />
                                </div>
                              </div>
                              <div className="col-lg-6 col-md-6">
                                <div className="billing-info">
                                  <label>Fax</label>
                                  <input type="text" />
                                </div>
                              </div>
                            </div>
                            <div className="billing-back-btn">
                              <div className="billing-btn">
                                <button type="submit">Continue</button>
                              </div>
                            </div>
                          </div>
                      </Accordion.Body>
                    </Accordion.Item>


                    <Accordion.Item eventKey="1" className="single-my-account mb-20">
                      <Accordion.Header className="panel-heading">
                          <span>2 .</span> Change your password
                      </Accordion.Header>
                      <Accordion.Body>
                          <div className="myaccount-info-wrapper">
                            <div className="account-info-wrapper">
                              <h4>Change Password</h4>
                              <h5>Your Password</h5>
                            </div>
                            <div className="row">
                              <div className="col-lg-12 col-md-12">
                                <div className="billing-info">
                                  <label>Password</label>
                                  <input type="password" />
                                </div>
                              </div>
                              <div className="col-lg-12 col-md-12">
                                <div className="billing-info">
                                  <label>Password Confirm</label>
                                  <input type="password" />
                                </div>
                              </div>
                            </div>
                            <div className="billing-back-btn">
                              <div className="billing-btn">
                                <button type="submit">Continue</button>
                              </div>
                            </div>
                          </div>
                      </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2" className="single-my-account mb-20">
                      <Accordion.Header className="panel-heading">
                          <span>3 .</span> Modify your address book entries
                      </Accordion.Header>
                      <Accordion.Body>
                          <div className="myaccount-info-wrapper">
                            <div className="account-info-wrapper">
                              <h4>Address Book Entries</h4>
                            </div>
                            <div className="entries-wrapper">
                              <div className="row">
                                <div className="col-lg-6 col-md-6 d-flex align-items-center justify-content-center">
                                  <div className="entries-info text-center">
                                    <p>John Doe</p>
                                    <p>Paul Park </p>
                                    <p>Lorem ipsum dolor set amet</p>
                                    <p>NYC</p>
                                    <p>New York</p>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-6 d-flex align-items-center justify-content-center">
                                  <div className="entries-edit-delete text-center">
                                    <button className="edit">Edit</button>
                                    <button>Delete</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="billing-back-btn">
                              <div className="billing-btn">
                                <button type="submit">Continue</button>
                              </div>
                            </div>
                          </div>
                      </Accordion.Body>
                    </Accordion.Item>

                    {/* ========================================
                        NEW: 주문 내역 섹션
                        ======================================== */}
                    <Accordion.Item eventKey="3" className="single-my-account mb-20">
                      <Accordion.Header className="panel-heading">
                        <span>4 .</span> View your order history
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="myaccount-info-wrapper">
                          <div className="account-info-wrapper">
                            <h4>Order History</h4>
                            <h5>Your Past Orders</h5>
                          </div>

                          {/* ========================================
                              주문 목록 표시
                              ======================================== */}
                          {orders && orders.length > 0 ? (
                            <div className="order-list">
                              {orders.map((order, index) => {
                                // ========================================
                                // 주문 총액 계산
                                // ========================================
                                const orderTotal = order.cartItems.reduce((total, item) => {
                                  const price = item.discount
                                    ? item.price * (1 - item.discount / 100)
                                    : item.price;
                                  return total + price * order.currency.currencyRate * item.quantity;
                                }, 0);

                                return (
                                  <div key={order.orderId || index} className="single-order mb-30">
                                    {/* ========================================
                                        주문 헤더: 주문 번호, 날짜, 총액
                                        ======================================== */}
                                    <div className="order-header bg-light p-3 mb-2">
                                      <div className="row">
                                        <div className="col-md-4">
                                          <strong>주문 번호:</strong>{' '}
                                          {order.orderId
                                            ? order.orderId.substring(0, 8)
                                            : 'N/A'}
                                        </div>
                                        <div className="col-md-4">
                                          <strong>주문 날짜:</strong>{' '}
                                          {order.createdAt
                                            ? new Date(order.createdAt).toLocaleDateString('ko-KR')
                                            : 'N/A'}
                                        </div>
                                        <div className="col-md-4">
                                          <strong>총액:</strong>{' '}
                                          {formatPrice(orderTotal, order.currency)}
                                        </div>
                                      </div>
                                    </div>

                                    {/* ========================================
                                        주문 상세: 상품 목록
                                        ======================================== */}
                                    <div className="order-items px-3">
                                      <ul className="list-unstyled">
                                        {order.cartItems.map((item, itemIndex) => {
                                          const discountedPrice = item.discount
                                            ? item.price * (1 - item.discount / 100)
                                            : item.price;

                                          return (
                                            <li key={item.cartItemId || itemIndex} className="mb-2">
                                              <div className="row">
                                                <div className="col-md-6">
                                                  {item.name} × {item.quantity}
                                                </div>
                                                <div className="col-md-6 text-end">
                                                  {formatPrice(
                                                    discountedPrice *
                                                      item.quantity *
                                                      order.currency.currencyRate,
                                                    order.currency
                                                  )}
                                                </div>
                                              </div>
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    </div>

                                    {/* ========================================
                                        주문 취소 버튼
                                        ======================================== */}
                                    <div className="order-actions px-3 pb-3">
                                      <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => {
                                          if (
                                            window.confirm(
                                              '이 주문을 취소하시겠습니까?'
                                            )
                                          ) {
                                            deleteOrder(order.orderId);
                                          }
                                        }}
                                      >
                                        주문 취소
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            /* ========================================
                                주문 내역이 없을 때
                                ======================================== */
                            <div className="text-center py-4">
                              <p>주문 내역이 없습니다.</p>
                            </div>
                          )}
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default MyAccount;
