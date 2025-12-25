import { Suspense, createContext, lazy, useContext, useState } from 'react';
import ScrollToTop from './helpers/scroll-top';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import product from './data/products.json';
import cart from './data/cart.json';
import wishlist from './data/wishlist.json';
import compare from './data/compare.json';

import './i18n';
import cogoToast from 'cogo-toast';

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

export const ShopGlobalCommonContext = createContext([]);

const App = () => {
  const [products, setProducts] = useState(product);
  const [cartItems, setCartItems] = useState(cart);
  const [currency, setCurrency] = useState({
    currencyName: 'KRW',
    currencySymbol: '₩',
    currencyRate: 1350,
  });
  const [wishlistItems, setWishlistItems] = useState(wishlist);
  const [compareItems, setCompareItems] = useState(compare);
  // 장바구니 추가
  const addToCartHandler = (product) => {
    setCartItems((prev) => {
      const exist = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedProductColor === product.selectedProductColor &&
          item.selectedProductSize === product.selectedProductSize
      );

      if (exist) {
        return prev.map((item) =>
          item.cartItemId === exist.cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prev, { ...product, quantity: 1, cartItemId: Date.now() }];
    });
    cogoToast.success('Added to cart', { position: 'bottom-left' });
  };

  // 위시리스트 추가
  const addToWishlistHandler = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        cogoToast.info('Product already in wishlist', { position: 'bottom-left' });
        return prev;
      }
      cogoToast.success('Added To wishlist', { position: 'bottom-left' });
      return [...prev, product];
    });
  };

  // 비교(compare) 추가
  const addToCompareHandler = (product) => {
    setCompareItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        cogoToast.info('Product already in compare', { position: 'bottom-left' });
        return prev;
      }
      cogoToast.success('Added To compare', { position: 'bottom-left' });
      return [...prev, product];
    });
  };

  return (
    <ShopGlobalCommonContext.Provider
      value={{
        products,
        setProducts,
        cartItems,
        setCartItems,
        currency,
        setCurrency,
        wishlistItems,
        setWishlistItems,
        compareItems,
        setCompareItems,
        addToCartHandler,
        addToWishlistHandler,
        addToCompareHandler,
      }}
    >
      <Router>
        <ScrollToTop>
          <Suspense
            fallback={
              <div className="flone-preloader-wrapper">
                <div className="flone-preloader">
                  <span></span>
                  <span></span>
                </div>
              </div>
            }
          >
            <Routes>
              <Route path={process.env.PUBLIC_URL + '/'} element={<HomeGridBanner />} />
              <Route
                path={process.env.PUBLIC_URL + '/home-grid-banner'}
                element={<HomeGridBanner />}
              />
              {/* Shop pages */}
              <Route
                path={process.env.PUBLIC_URL + '/shop-grid-standard'}
                element={<ShopGridStandard />}
              />
              <Route
                path={process.env.PUBLIC_URL + '/shop-grid-filter'}
                element={<ShopGridFilter />}
              />

              {/* Shop product pages */}
              <Route
                path={process.env.PUBLIC_URL + '/product/:id'}
                element={<ProductFixedImage />}
              />

              {/* Blog pages */}
              <Route path={process.env.PUBLIC_URL + '/blog-standard'} element={<BlogStandard />} />
              <Route
                path={process.env.PUBLIC_URL + '/blog-no-sidebar'}
                element={<BlogNoSidebar />}
              />
              <Route
                path={process.env.PUBLIC_URL + '/blog-right-sidebar'}
                element={<BlogRightSidebar />}
              />
              <Route
                path={process.env.PUBLIC_URL + '/blog-details-standard'}
                element={<BlogDetailsStandard />}
              />

              {/* Other pages */}
              <Route path={process.env.PUBLIC_URL + '/about'} element={<About />} />
              <Route path={process.env.PUBLIC_URL + '/contact'} element={<Contact />} />
              <Route path={process.env.PUBLIC_URL + '/my-account'} element={<MyAccount />} />
              <Route
                path={process.env.PUBLIC_URL + '/login-register'}
                element={<LoginRegister />}
              />

              <Route path={process.env.PUBLIC_URL + '/cart'} element={<Cart />} />
              <Route path={process.env.PUBLIC_URL + '/wishlist'} element={<Wishlist />} />
              <Route path={process.env.PUBLIC_URL + '/compare'} element={<Compare />} />
              <Route path={process.env.PUBLIC_URL + '/checkout'} element={<Checkout />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ScrollToTop>
      </Router>
    </ShopGlobalCommonContext.Provider>
  );
};

export default App;
