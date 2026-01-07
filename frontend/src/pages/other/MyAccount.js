import { Fragment, useContext } from "react";
import { useLocation } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import Breadcrumb from "../../wrappers/breadcrumb/Breadcrumb";
import { ShopGlobalCommonContext } from "../../App";
import { formatPrice } from "../../helpers/price";

const MyAccount = () => {
  const { pathname } = useLocation();

  // ========================================
  // Context에서 주문 목록 가져오기
  // ========================================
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
            { label: "Home", path: process.env.PUBLIC_URL + "/" },
            { label: "My Account", path: process.env.PUBLIC_URL + pathname },
          ]}
        />

        <div className="myaccount-area pb-80 pt-100">
          <div className="container">
            <div className="row">
              <div className="ms-auto me-auto col-lg-9">
                <div className="myaccount-wrapper">
                  <Accordion defaultActiveKey="0">
                    <Accordion.Item
                      eventKey="0"
                      className="single-my-account mb-20"
                    >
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

                    <Accordion.Item
                      eventKey="1"
                      className="single-my-account mb-20"
                    >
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

                    <Accordion.Item
                      eventKey="2"
                      className="single-my-account mb-20"
                    >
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
                        주문 내역 섹션
                        ======================================== */}
                    <Accordion.Item
                      eventKey="3"
                      className="single-my-account mb-20"
                    >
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
                                // ✅ cartItems(템플릿) / orderItems(백엔드) 모두 대응
                                const items =
                                  order?.cartItems ?? order?.orderItems ?? [];

                                // ✅ currency fallback
                                const cur = order?.currency ?? currency;
                                const rate = cur?.currencyRate ?? 1;

                                // ✅ 주문 총액 계산 (reduce 안전)
                                const orderTotal = items.reduce((total, item) => {
                                  const price = Number(item?.price ?? 0);
                                  const qty = Number(item?.quantity ?? 1);

                                  // cartItems에는 discount가 있을 수 있음
                                  const finalPrice =
                                    item?.discount != null
                                      ? price * (1 - Number(item.discount) / 100)
                                      : price;

                                  return total + finalPrice * rate * qty;
                                }, 0);

                                // ✅ 주문번호/날짜 안전
                                const orderIdText =
                                  order?.orderId != null
                                    ? String(order.orderId).substring(0, 8)
                                    : "N/A";

                                const orderDateText = order?.createdAt
                                  ? new Date(order.createdAt).toLocaleDateString(
                                      "ko-KR"
                                    )
                                  : order?.orderDate
                                  ? new Date(order.orderDate).toLocaleDateString(
                                      "ko-KR"
                                    )
                                  : "N/A";

                                return (
                                  <div
                                    key={order?.orderId ?? index}
                                    className="single-order mb-30"
                                  >
                                    {/* ===== 주문 헤더 ===== */}
                                    <div className="order-header bg-light p-3 mb-2">
                                      <div className="row">
                                        <div className="col-md-4">
                                          <strong>주문 번호:</strong>{" "}
                                          {orderIdText}
                                        </div>
                                        <div className="col-md-4">
                                          <strong>주문 날짜:</strong>{" "}
                                          {orderDateText}
                                        </div>
                                        <div className="col-md-4">
                                          <strong>총액:</strong>{" "}
                                          {formatPrice(orderTotal, cur)}
                                        </div>
                                      </div>
                                    </div>

                                    {/* ===== 주문 상세: 상품 목록 ===== */}
                                    {items.length > 0 && (
                                      <div className="order-body p-3">
                                        <ul className="list-unstyled mb-0">
                                          {items.map((item) => {
                                            const itemName =
                                              item?.name ??
                                              item?.product?.name ??
                                              `상품 #${
                                                item?.productId ??
                                                item?.product?.id ??
                                                ""
                                              }`;

                                            const itemKey =
                                              item?.cartItemId ??
                                              item?.orderItemId ??
                                              item?.productId ??
                                              item?.product?.id ??
                                              Math.random();

                                            return (
                                              <li
                                                key={itemKey}
                                                className="d-flex justify-content-between mb-1"
                                              >
                                                <span>
                                                  {itemName} ×{" "}
                                                  {item?.quantity ?? 1}
                                                </span>
                                                <span>
                                                  {formatPrice(
                                                    Number(item?.price ?? 0) *
                                                      Number(item?.quantity ?? 1) *
                                                      rate,
                                                    cur
                                                  )}
                                                </span>
                                              </li>
                                            );
                                          })}
                                        </ul>
                                      </div>
                                    )}

                                    {/* ===== 주문 취소 버튼 ===== */}
                                    <div className="order-actions px-3 pb-3">
                                      <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => {
                                          if (
                                            window.confirm(
                                              "이 주문을 취소하시겠습니까?"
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
