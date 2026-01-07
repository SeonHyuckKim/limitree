import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../../components/seo';
import LayoutOne from '../../../layouts/LayoutOne';
import * as productApi from '../../../api/productApi';
import { useTranslation } from 'react-i18next';

const AdminProductRegist = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    price: '',
    discount: '',
    sku: '',
    stock: '',
    category: '',
    isNew: false,
    offerEnd: '',
    shortDescription: '',
    fullDescription: ''
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await productApi.addProduct(form);
    navigate('/admin-product');
  };

  return (
    <Fragment>
      <SEO titleTemplate={t('admin.product_regist')} />
      <LayoutOne headerTop="visible">
        <div className="cart-main-area pt-90 pb-100">
          <div className="container">
            <h3 className="cart-page-title">{t('admin.product_regist')}</h3>

            <form onSubmit={onSubmit} className="billing-info-wrap">

              {/* 상품명 */}
              <div className="billing-info mb-20">
                <label>상품명</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                />
              </div>

              {/* 가격 */}
              <div className="billing-info mb-20">
                <label>가격</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={onChange}
                />
              </div>

              {/* 할인율 */}
              <div className="billing-info mb-20">
                <label>할인율 (%)</label>
                <input
                  type="number"
                  name="discount"
                  value={form.discount}
                  onChange={onChange}
                />
              </div>

              {/* SKU */}
              <div className="billing-info mb-20">
                <label>SKU</label>
                <input
                  type="text"
                  name="sku"
                  value={form.sku}
                  onChange={onChange}
                />
              </div>

              {/* 재고 */}
              <div className="billing-info mb-20">
                <label>재고 수량</label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={onChange}
                />
              </div>

              {/* 카테고리 */}
              <div className="billing-info mb-20">
                <label>카테고리</label>
                <input
                  type="text"
                  name="category"
                  placeholder="예: CLOTHES / TOP / TSHIRT"
                  value={form.category}
                  onChange={onChange}
                />
              </div>

                {/* 신상품 여부 */}
                <div>
                신상품

                    <input
                    type="checkbox"
                    name="isNew"
                    checked={form.isNew}
                    onChange={onChange}
                    />
                </div>

              {/* 판매 종료일 */}
              <div className="billing-info mb-20">
                <label>판매 종료일</label>
                <input
                  type="date"
                  name="offerEnd"
                  value={form.offerEnd}
                  onChange={onChange}
                />
              </div>

              {/* 간단 설명 */}
              <div className="billing-info mb-20">
                <label>간단 설명</label>
                <textarea
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={onChange}
                />
              </div>

              {/* 상세 설명 */}
              <div className="billing-info mb-20">
                <label>상세 설명</label>
                <textarea
                  name="fullDescription"
                  value={form.fullDescription}
                  onChange={onChange}
                />
              </div>

              <button type="submit" className="btn btn-primary mt-20">
                상품 등록
              </button>
            </form>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default AdminProductRegist;
