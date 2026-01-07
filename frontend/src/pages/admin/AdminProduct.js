import { Fragment, useContext, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import SEO from '../../components/seo';
import { getDiscountPrice } from '../../helpers/product';
import LayoutOne from '../../layouts/LayoutOne';
import Breadcrumb from '../../wrappers/breadcrumb/Breadcrumb';
import { ShopGlobalCommonContext } from '../../App';

import { getSortedProducts } from '../../helpers/product';




const AdminProduct = () => {
    const { t } = useTranslation();

  const [layout, setLayout] = useState('grid three-column');
  const [sortType, setSortType] = useState('');
  const [sortValue, setSortValue] = useState('');
  const [filterSortType, setFilterSortType] = useState('');
  const [filterSortValue, setFilterSortValue] = useState('');
  const [offset, setOffset] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentData, setCurrentData] = useState([]);
  const [sortedProducts, setSortedProducts] = useState([]);
  const { products } = useContext(ShopGlobalCommonContext);

  const pageLimit = 15;
  let { pathname } = useLocation();

  const getLayout = (layout) => {
    setLayout(layout);
  };

  const getSortParams = (sortType, sortValue) => {
    setSortType(sortType);
    setSortValue(sortValue);
  };

  const getFilterSortParams = (sortType, sortValue) => {
    setFilterSortType(sortType);
    setFilterSortValue(sortValue);
  };

  useEffect(() => {
    //producApi로 productList 요청
    let sortedProducts = getSortedProducts(products, sortType, sortValue);
    const filterSortedProducts = getSortedProducts(sortedProducts, filterSortType, filterSortValue);
    sortedProducts = filterSortedProducts;
    setSortedProducts(sortedProducts);
    setCurrentData(sortedProducts.slice(offset, offset + pageLimit));
  }, [offset, products, sortType, sortValue, filterSortType, filterSortValue]);


  return (
    <Fragment>
      <SEO titleTemplate={t('cart.title')} description={t('cart.description')} />

      <LayoutOne headerTop="visible">


        <div className="cart-main-area pt-90 pb-100">
          <div className="container">
            {products && products.length >= 1 ? (
              <Fragment>
                <h3 className="cart-page-title">{t('admin.product_list')}</h3>

                <div className="row">
                  <div className="col-12">
                    <div className="table-content table-responsive cart-table-content">
                      <table>
                        <thead>
                          <tr>
                            <th>{t('admin.ptoduct_table.id')}</th>
                            <th>{t('admin.ptoduct_table.name')}</th>
                            <th>{t('admin.ptoduct_table.price')}</th>
                            <th>{t('admin.ptoduct_table.discount')}</th>
                            <th>{t('admin.ptoduct_table.rating')}</th>
                            <th>{t('admin.ptoduct_table.saleCount')}</th>
                            <th>{t('admin.ptoduct_table.new')}</th>
                            <th>{t('admin.ptoduct_table.sku')}</th>
                            <th>{t('admin.ptoduct_table.category')}</th>
                            <th>{t('admin.ptoduct_table.ratitagng')}</th>
                            <th>{t('admin.ptoduct_table.offerEnd')}</th>
                            <th>{t('admin.delete')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => {
                            return (
                              
                              <tr key={product.id}>
                                <td className="product-thumbnail">
                                  <Link to={process.env.PUBLIC_URL + '/product/' + product.id}>
                                    <img
                                      className="img-fluid"
                                      src={process.env.PUBLIC_URL + product.image[0]}
                                      alt={product.name}
                                    />
                                  </Link>
                                </td>

                                <td className="product-name">
                                  <Link to={process.env.PUBLIC_URL + '/product/' + product.id}>
                                    {product.name}
                                  </Link>
                                </td>

                                <td className="product-price-cart">
                                  {product.price}
                                </td>

                                <td className="product-quantity">
                                  <div className="cart-plus-minus">
                                    {product.discount}
                                  </div>
                                </td>

                                <td className="product-subtotal">
                                  {product.rating}
                                </td>

                                <td className="product-remove">
                                  {product.saleCount}
                                </td>

                                <td className="product-remove">
                                  {product.isNew}
                                </td>

                                <td className="product-remove">
                                  {product.sku}
                                </td>

                                <td className="product-remove">
                                  {product.category}
                                </td>

                                <td className="product-remove">
                                  {product.ratitagng}
                                </td>

                                <td className="product-remove">
                                   {product.offerEnd}
                                </td>

                                <td className="product-remove">
                                  <button
                                    onClick={() => alert("야이디로 삭제")}
                                  >
                                    <i className="fa fa-times"></i>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* 하단 버튼 */}
                <div className="row">
                  <div className="col-lg-12">
                    <div className="cart-shiping-update-wrapper">
                      <div className="cart-shiping-update">
                        <Link to={process.env.PUBLIC_URL + '/shop-grid-standard'}>
                          {t('cart.continue_shopping')}
                        </Link>
                      </div>
                      <div className="cart-clear">
                        <button onClick={alert("아이템 다지우기")}>{t('cart.clear_cart')}</button>
                      </div>
                    </div>
                  </div>
                </div>


              </Fragment>
            ) : (
              <div className="row">
                <div className="col-lg-12">
                  <div className="item-empty-area text-center">
                    <div className="item-empty-area__icon mb-30">
                      <i className="pe-7s-cart"></i>
                    </div>
                    <div className="item-empty-area__text">
                      {t('admin.empty')}
                      <br />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default AdminProduct;
