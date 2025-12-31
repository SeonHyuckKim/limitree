import { useNavigate } from 'react-router-dom';
import { Fragment, useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cogoToast from 'cogo-toast';

import SEO from '../../components/seo';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { getDiscountPrice } from '../../helpers/product';
import { ShopGlobalCommonContext } from '../../App';

const Checkout = () => {

  useEffect(() => {
    const script = document.createElement('script');
    script.src =
      '//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

const handlePostcode = () => {
  if (!window.daum || !window.daum.Postcode) {
    cogoToast.error('주소 검색 로딩 중입니다. 잠시 후 다시 시도해주세요.');
    return;
  }

  new window.daum.Postcode({
    oncomplete: function (data) {
      let fullAddress = data.address;
      let extraAddress = '';

      if (data.addressType === 'R') {
        if (data.bname) extraAddress += data.bname;
        if (data.buildingName)
          extraAddress += extraAddress
            ? `, ${data.buildingName}`
            : data.buildingName;
        if (extraAddress) fullAddress += ` (${extraAddress})`;
      }

      setBillingInfo((prev) => ({
        ...prev,
        zip: data.zonecode,
        streetAddress: fullAddress,
      }));
    },
  }).open();
};
  
  const { t } = useTranslation();
  const navigate = useNavigate();
  let cartTotalPrice = 0;
  let { pathname } = useLocation();

  
  // ========================================
  // Context에서 주문 관련 데이터 및 함수 가져오기
  // ========================================
  const { cartItems, currency, deleteAllFromCartHandler, addOrder } =
    useContext(ShopGlobalCommonContext);

  // ========================================
  // 폼 입력 상태 관리
  // ========================================
  const [billingInfo, setBillingInfo] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    country: '',
    streetAddress: '',
    addressLine2: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    email: '',
    orderNotes: '',
  });

  // 입력 값 변경 핸들러
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBillingInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ========================================
  // 폼 유효성 검사
  // ========================================
  const validateForm = () => {
    const requiredFields = [
      { field: 'firstName', label: '이름' },
      { field: 'lastName', label: '성' },
      { field: 'streetAddress', label: '주소' },
      { field: 'city', label: '도시' },
      { field: 'zip', label: '우편번호' },
      { field: 'phone', label: '전화번호' },
      { field: 'email', label: '이메일' },
    ];

    for (let { field, label } of requiredFields) {
      if (!billingInfo[field] || billingInfo[field].trim() === '') {
        cogoToast.error(`${label}을(를) 입력해주세요`, { position: 'bottom-left' });
        return false;
      }
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(billingInfo.email)) {
      cogoToast.error('올바른 이메일 형식을 입력해주세요', { position: 'bottom-left' });
      return false;
    }

    return true;
  };

  // ========================================
  // 주문하기 버튼 핸들러
  // ========================================
  // 1. 폼 유효성 검사
  // 2. 주문 데이터 생성
  // 3. 백엔드에 주문 생성 요청 (addOrder 호출)
  // 4. 성공 시 장바구니 비우기
  // 5. 주문 완료 페이지로 이동
  const placeOrderHandler = async () => {
    // 장바구니가 비어있으면 실행하지 않음
    if (!cartItems || cartItems.length === 0) return;

    // ========================================
    // 폼 유효성 검사
    // ========================================
    if (!validateForm()) {
      return;
    }

    // ========================================
    // 주문 데이터 생성
    // ========================================
    const orderData = {
      cartItems: cartItems, // 장바구니 항목들
      currency: currency, // 통화 정보
      billingInfo: billingInfo, // 배송지 정보
    };

    console.log('주문 데이터:', orderData);

    // ========================================
    // 백엔드에 주문 생성 요청
    // ========================================
    // useOrders의 addOrder 함수 호출
    // 이 함수는 백엔드 API를 호출하고 성공 시 주문 객체를 반환
    const createdOrder = await addOrder(orderData);

    // ========================================
    // 주문 성공 시 처리
    // ========================================
    if (createdOrder) {
      // 주문이 성공적으로 생성되면 장바구니 비우기
      await deleteAllFromCartHandler();

      // 주문 완료 페이지로 이동
      navigate(process.env.PUBLIC_URL + '/order-complete');
    } else {
      // 주문 실패 시 (에러는 useOrders에서 처리됨)
      console.error('주문 생성 실패');
    }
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
                          <label>{t('checkout.first_name')} *</label>
                          <input
                            type="text"
                            name="firstName"
                            value={billingInfo.firstName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.last_name')} *</label>
                          <input
                            type="text"
                            name="lastName"
                            value={billingInfo.lastName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.company_name')}</label>
                          <input
                            type="text"
                            name="companyName"
                            value={billingInfo.companyName}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-select mb-20">
                          <label>{t('checkout.country')}</label>
                          <select
                            name="country"
                            value={billingInfo.country}
                            onChange={handleInputChange}
                          >
                            <option value="">{t('checkout.select_country')}</option>
                            <option value="Bangladesh">Bangladesh</option>
                            <option value="Albania">Albania</option>
                            <option value="Belgium">Belgium</option>
                            <option value="Korea">Korea</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.street_address')} *</label>
                          <input
                            className="billing-address"
                            placeholder={t('checkout.address_line_1')}
                            type="text"
                            name="streetAddress"
                            value={billingInfo.streetAddress}
                            onChange={handleInputChange}
                            required
                          />
                          <input
                            placeholder={t('checkout.address_line_2')}
                            type="text"
                            name="addressLine2"
                            value={billingInfo.addressLine2}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.city')} *</label>
                          <input
                            type="text"
                            name="city"
                            value={billingInfo.city}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.state')}</label>
                          <input
                            type="text"
                            name="state"
                            value={billingInfo.state}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.zip')} *</label>
                          <input
                            type="text"
                            name="zip"
                            value={billingInfo.zip}
                            onChange={handleInputChange}
                            onClick={handlePostcode}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.phone')} *</label>
                          <input
                            type="text"
                            name="phone"
                            value={billingInfo.phone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <div className="billing-info mb-20">
                          <label>{t('checkout.email')} *</label>
                          <input
                            type="email"
                            name="email"
                            value={billingInfo.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>

               
                    <div className="additional-info-wrap">
                      <h4>{t('checkout.additional_info')}</h4>
                      <div className="additional-info">
                        <label>{t('checkout.order_notes')}</label>
                        <textarea
                          placeholder={t('checkout.order_notes_placeholder')}
                          name="orderNotes"
                          value={billingInfo.orderNotes}
                          onChange={handleInputChange}
                        />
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
