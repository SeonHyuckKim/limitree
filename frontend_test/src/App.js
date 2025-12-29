import { Suspense, createContext, lazy, useState, useMemo } from 'react';
import ScrollToTop from './helpers/scroll-top';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserProvider from "./context/UserProvider";

import productsData from './data/products.json';
import cartData from './data/cart.json';
import wishlistData from './data/wishlist.json';
import compareData from './data/compare.json';
import ordersData from './data/orders.json';
import reviewsData from './data/reviews.json';
import additionalInfoImageMapping from './data/additionalInfoImageMapping.json';

import './i18n';
import { useCart } from './hooks/useCart';
import { useWishlist } from './hooks/useWishlist';
import { useCompare } from './hooks/useCompare';
import { useOrders } from './hooks/useOrders';
import { useReview } from "./hooks/useReview";


/* ======================
   Lazy Pages
====================== */
// home pages
const HomeGridBanner = lazy(() => import('./pages/home/HomeGridBanner'));
// shop pages
const ShopGridStandard = lazy(() => import('./pages/shop/ShopGridStandard'));
const ShopGridFilter = lazy(() => import('./pages/shop/ShopGridFilter'));
// product pages
const ProductFixedImage = lazy(() => import('./pages/shop-product/ProductFixedImage'));
// blog pages
const BlogStandard = lazy(() => import('./pages/blog/BlogStandard'));
const BlogNoSidebar = lazy(() => import('./pages/blog/BlogNoSidebar'));
const BlogRightSidebar = lazy(() => import('./pages/blog/BlogRightSidebar'));
const BlogDetailsStandard = lazy(() => import('./pages/blog/BlogDetailsStandard'));
// other pages
const About = lazy(() => import('./pages/other/About'));
const Contact = lazy(() => import('./pages/other/Contact'));
const MyAccount = lazy(() => import('./pages/other/MyAccount'));
const LoginRegister = lazy(() => import('./pages/other/LoginRegister'));
const Cart = lazy(() => import('./pages/other/Cart'));
const Wishlist = lazy(() => import('./pages/other/Wishlist'));
const Compare = lazy(() => import('./pages/other/Compare'));
const Checkout = lazy(() => import('./pages/other/Checkout'));
const NotFound = lazy(() => import('./pages/other/NotFound'));
const OrderComplete = lazy(() => import('./pages/other/OrderComplete'));

/* ======================
   Context
====================== */
export const ShopGlobalCommonContext = createContext(null);

const App = () => {
  /* ======================
     Global StateNotFound
  ====================== */

  // 이미지 경로에서 키 추출 함수
  const getImageKey = (imagePath) => {
    const fileMatch = imagePath?.match(/fashion\/([^/]+)\.jpg/);
    if (fileMatch) {
      return `fashion-${fileMatch[1]}`;
    }
    return 'default';
  };

  // 제품 데이터에 additionalInfoImage 자동 주입
  const products = useMemo(() => {
    return productsData.map(product => {
      const firstImage = product.image?.[0];
      if (firstImage) {
        const key = getImageKey(firstImage);
        return {
          ...product,
          additionalInfoImage: additionalInfoImageMapping[key] || additionalInfoImageMapping.default
        };
      }
      return {
        ...product,
        additionalInfoImage: additionalInfoImageMapping.default
      };
    });
  }, []);

  const [currency, setCurrency] = useState({
    currencyName: 'KRW',
    currencySymbol: '₩',
    currencyRate: 1,
    decimal: 0,
  });
  const { cartItems, addToCart, decreaseCart, deleteFromCart, deleteAllFromCart } =
    useCart(cartData);
  const { wishlistItems, addToWishlist, deleteFromWishlist, deleteAllFromWishlist } =
    useWishlist(wishlistData);
  const { compareItems, addToCompare, deleteFromCompare, deleteAllFromCompare } =
    useCompare(compareData);
  const { orders, setOrders, addOrder, deleteOrder, deleteAllOrders } = useOrders(ordersData);
  const { reviews, addReview, getReviewsByProductId } = useReview(reviewsData);

  /* ======================
     user
    ====================== */



  /* ======================
     Provider
  ====================== */
  return (
     <UserProvider>
    <ShopGlobalCommonContext.Provider
      value={{
        products,
        currency,
        
        cartItems,
        wishlistItems,
        compareItems,
        orders,

        addToCartHandler: addToCart,
        decreaseCartHandler: decreaseCart,
        deleteFromCartHandler: deleteFromCart,
        deleteAllFromCartHandler: deleteAllFromCart,

        addToWishlistHandler: addToWishlist,
        deleteFromWishlistHandler: deleteFromWishlist,
        deleteAllFromWishlistHandler: deleteAllFromWishlist,

        addToCompareHandler: addToCompare,
        deleteFromCompareHandler: deleteFromCompare,
        deleteAllFromCompareHandler: deleteAllFromCompare,

        setOrders,
        setCurrency,
        addOrder,
        deleteOrder,
        deleteAllOrders,

        reviews,
        addReview,
        getReviewsByProductId,

      }}
    >
      <Router>
        <ScrollToTop>
          <Suspense
            fallback={
              <div className="flone-preloader-wrapper">
                <div className="flone-preloader">
                  <span />
                  <span />
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomeGridBanner />} />
              <Route path="/shop-grid-standard" element={<ShopGridStandard />} />
              <Route path="/shop-grid-filter" element={<ShopGridFilter />} />
              <Route path="/product/:id" element={<ProductFixedImage />} />

              <Route path="/blog-standard" element={<BlogStandard />} />
              <Route path="/blog-no-sidebar" element={<BlogNoSidebar />} />
              <Route path="/blog-right-sidebar" element={<BlogRightSidebar />} />
              <Route path="/blog-details-standard" element={<BlogDetailsStandard />} />

              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/my-account" element={<MyAccount />} />
              <Route path="/login-register" element={<LoginRegister />} />

              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-complete" element={<OrderComplete />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ScrollToTop>
      </Router>
    </ShopGlobalCommonContext.Provider>
    </UserProvider>
  );
};

export default App;
