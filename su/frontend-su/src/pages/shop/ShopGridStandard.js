import { Fragment, useState, useEffect, useContext } from "react";
import Paginator from "react-hooks-paginator";
import { useLocation } from "react-router-dom";
import { getSortedProducts } from "../../helpers/product";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import Breadcrumb from "../../wrappers/breadcrumb/Breadcrumb";
import ShopSidebar from "../../wrappers/product/ShopSidebar";
import ShopTopbar from "../../wrappers/product/ShopTopbar";
import ShopProducts from "../../wrappers/product/ShopProducts";
import { ShopGlobalCommonContext } from "../../App";

const ShopGridStandard = () => {
  /* ===========================
     레이아웃 / 정렬 상태
  =========================== */
  const [layout, setLayout] = useState("grid three-column");
  const [sortType, setSortType] = useState("");
  const [sortValue, setSortValue] = useState("");
  const [filterSortType, setFilterSortType] = useState("");
  const [filterSortValue, setFilterSortValue] = useState("");

  /* ===========================
     페이지네이션 상태
  =========================== */
  const [offset, setOffset] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentData, setCurrentData] = useState([]);
  const [sortedProducts, setSortedProducts] = useState([]);

  /* ===========================
     🔥 전역 Context
     products         : 전체 상품
     selectedCategory : 선택된 카테고리
  =========================== */
  const { products, selectedCategory } =
    useContext(ShopGlobalCommonContext);

  const pageLimit = 15;
  const { pathname } = useLocation();

  /* ===========================
     레이아웃 변경
  =========================== */
  const getLayout = (layout) => {
    setLayout(layout);
  };

  /* ===========================
     정렬 (가격, 이름 등)
  =========================== */
  const getSortParams = (type, value) => {
    setSortType(type);
    setSortValue(value);
  };

  /* ===========================
     Topbar 필터 정렬
  =========================== */
  const getFilterSortParams = (type, value) => {
    setFilterSortType(type);
    setFilterSortValue(value);
  };

  /* ===========================
     🔥 핵심 로직
     - 정렬
     - 카테고리 필터
     - 페이지네이션
  =========================== */
  useEffect(() => {
    if (!products || products.length === 0) {
      setCurrentData([]);
      return;
    }

    // 1️⃣ 기본 정렬
    let result = getSortedProducts(products, sortType, sortValue);

    // 2️⃣ ✅ 카테고리 필터 (모든 구조 대응)
    if (selectedCategory) {
      result = result.filter((product) => {
        // case 1: category가 배열 (Flone 기본)
        if (Array.isArray(product.category)) {
          return product.category.includes(selectedCategory);
        }

        // case 2: categoryId 단일 값
        if (product.categoryId !== undefined) {
          return product.categoryId === selectedCategory;
        }

        // case 3: category 객체
        if (product.category?.id !== undefined) {
          return product.category.id === selectedCategory;
        }

        return false;
      });
    }

    // 3️⃣ 추가 필터 정렬
    result = getSortedProducts(
      result,
      filterSortType,
      filterSortValue
    );

    // 4️⃣ 상태 반영
    setSortedProducts(result);
    setCurrentData(result.slice(offset, offset + pageLimit));
  }, [
    products,
    sortType,
    sortValue,
    filterSortType,
    filterSortValue,
    selectedCategory,
    offset,
  ]);

  return (
    <Fragment>
      <SEO
        titleTemplate="Shop Page"
        description="Shop page of flone react minimalist eCommerce template."
      />

      <LayoutOne headerTop="visible">
        {/* breadcrumb */}
        <Breadcrumb
          pages={[
            { label: "Home", path: process.env.PUBLIC_URL + "/" },
            { label: "Shop", path: process.env.PUBLIC_URL + pathname },
          ]}
        />

        <div className="shop-area pt-95 pb-100">
          <div className="container">
            <div className="row">
              {/* ===========================
                  왼쪽 사이드바
              =========================== */}
              <div className="col-lg-3 order-2 order-lg-1">
                <ShopSidebar
                  products={products}
                  getSortParams={getSortParams}
                  sideSpaceClass="mr-30"
                />
              </div>

              {/* ===========================
                  상품 영역
              =========================== */}
              <div className="col-lg-9 order-1 order-lg-2">
                <ShopTopbar
                  getLayout={getLayout}
                  getFilterSortParams={getFilterSortParams}
                  productCount={products.length}
                  sortedProductCount={sortedProducts.length}
                />

                {/* 상품 리스트 */}
                <ShopProducts
                  layout={layout}
                  products={currentData}
                />

                {/* 페이지네이션 */}
                <div className="pro-pagination-style text-center mt-30">
                  <Paginator
                    totalRecords={sortedProducts.length}
                    pageLimit={pageLimit}
                    pageNeighbours={2}
                    setOffset={setOffset}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    pageContainerClass="mb-0 mt-0"
                    pagePrevText="«"
                    pageNextText="»"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default ShopGridStandard;
