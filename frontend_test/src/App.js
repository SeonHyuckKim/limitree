import { Fragment, Suspense, createContext, lazy, useState } from 'react';
import ScrollToTop from './helpers/scroll-top';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import productsData from './data/products.json';
import cartData from './data/cart.json';
import wishlistData from './data/wishlist.json';
import compareData from './data/compare.json';

import './i18n';
import cogoToast from 'cogo-toast';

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

/* ======================
   Context
====================== */
export const ShopGlobalCommonContext = createContext(null);

const App = () => {
  /* ======================
     Global State
  ====================== */
  const [products] = useState(productsData);
  const [cartItems, setCartItems] = useState(cartData);
  const [wishlistItems, setWishlistItems] = useState(wishlistData);
  const [compareItems, setCompareItems] = useState(compareData);

  const [currency] = useState({
    currencyName: 'KRW',
    currencySymbol: '₩',
    currencyRate: 1350,
    decimal: 0,
  });

  /* ======================
     Cart
  ====================== */
  const addToCartHandler = (product) => {
    setCartItems((prev) => {
      const exist = prev.find(
        (item) =>
          item.id === product.id &&
          (item.selectedProductColor ?? null) === (product.selectedProductColor ?? null) &&
          (item.selectedProductSize ?? null) === (product.selectedProductSize ?? null)
      );

      if (exist) {
        cogoToast.info('Product already in cart', { position: 'bottom-left' });
        return prev.map((item) =>
          item.cartItemId === exist.cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      cogoToast.success('Added to cart', { position: 'bottom-left' });
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          cartItemId: Date.now(),
        },
      ];
    });
  };
  const decreaseCartHandler = (cartItemId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const deleteFromCartHandler = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    cogoToast.error('Removed from cart', { position: 'bottom-left' });
  };

  const deleteAllFromCartHandler = () => {
    setCartItems([]);
    cogoToast.error('Cart cleared', { position: 'bottom-left' });
  };

  /* ======================
     Wishlist
  ====================== */
  const addToWishlistHandler = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        cogoToast.info('Product already in wishlist', {
          position: 'bottom-left',
        });
        return prev;
      }
      cogoToast.success('Added to wishlist', {
        position: 'bottom-left',
      });
      return [...prev, product];
    });
  };

  const deleteFromWishlistHandler = (productId) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    cogoToast.error('Removed from wishlist', {
      position: 'bottom-left',
    });
  };
  const deleteAllFromWishlistHandler = () => {
    setWishlistItems([]); // ⭐ 핵심
  };

  /* ======================
     Compare
  ====================== */
  const addToCompareHandler = (product) => {
    setCompareItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        cogoToast.info('Product already in compare', {
          position: 'bottom-left',
        });
        return prev;
      }
      cogoToast.success('Added to compare', {
        position: 'bottom-left',
      });
      return [...prev, product];
    });
  };

  const deleteFromCompareHandler = (item) => {
    setCompareItems((prev) => prev.filter((compareItem) => compareItem.id !== item.id));
    cogoToast.error('Removed from compare', {
      position: 'bottom-left',
    });
  };

  const deleteAllFromCompareHandler = () => {
    setCompareItems([]);
    cogoToast.error('Compare list cleared', {
      position: 'bottom-left',
    });
  };

  /* ======================
     Provider
  ====================== */
  return (
    <ShopGlobalCommonContext.Provider
      value={{
        products,
        currency,

        cartItems,
        wishlistItems,
        compareItems,

        addToCartHandler,
        decreaseCartHandler,
        deleteFromCartHandler,
        deleteAllFromCartHandler,

        addToWishlistHandler,
        deleteFromWishlistHandler,
        deleteAllFromWishlistHandler,

        addToCompareHandler,
        deleteFromCompareHandler,
        deleteAllFromCompareHandler,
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

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ScrollToTop>
      </Router>
    </ShopGlobalCommonContext.Provider>
  );
};

export default App;
