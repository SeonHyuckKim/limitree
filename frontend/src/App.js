import { Suspense, createContext, lazy, useState } from 'react';
import ScrollToTop from './helpers/scroll-top';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import wishlistData from './data/wishlist.json';
import compareData from './data/compare.json';
import ordersData from './data/orders.json';

import './i18n';
import { useCart } from './hooks/useCart';
import { useWishlist } from './hooks/useWishlist';
import { useCompare } from './hooks/useCompare';
import { useOrders } from './hooks/useOrders';

import { useProducts } from './hooks/useProducts';

import UserListPage from "./pages/admin/users/UserListPage";
import AdminLayout from "./layouts/AdminLayout";
import UserDetailPage from "./pages/admin/users/UserDetailPage";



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
//admin
const AdminOrder = lazy(() => import('./pages/admin/AdminOrder'));
const AdminProduct = lazy(() => import('./pages/admin/product/AdminProduct'));
const AdminProductCreatePage = lazy(() => import('./pages/admin/product/AdminProductCreatePage'));
const AdminProductUpdatePage = lazy(() => import('./pages/admin/product/AdminProductUpdatePage'));
const AdminReviewList = lazy(() => import('./pages/admin/review/AdminReviewList'));





/* ======================
   Context
====================== */
export const ShopGlobalCommonContext = createContext(null);

const App = () => {
  /* ======================
     Global StateNotFound
  ====================== */


  // 커스텀 훅으로 제품 데이터에 additionalInfoImage 자동 주입
  /* const products = useProductsWithAdditionalInfo(productsData); */


  const [currency, setCurrency] = useState({
    currencyName: 'KRW',
    currencySymbol: '₩',
    currencyRate: 1,
    decimal: 0,
  });
  const { cartItems, addToCart, decreaseCart, deleteFromCart, deleteAllFromCart } =
    useCart([]);
  const { wishlistItems, addToWishlist, deleteFromWishlist, deleteAllFromWishlist } =
    useWishlist(wishlistData);
  const { compareItems, addToCompare, deleteFromCompare, deleteAllFromCompare } =
    useCompare(compareData);
  const { orders, setOrders, addOrder, deleteOrder, deleteAllOrders } = useOrders(ordersData);
  const { products} = useProducts([]);
  
  /* ======================
     user
    ====================== */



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

              <Route path="/admin" element={<AdminLayout />}>
              <Route path="/admin/users" element={<UserListPage />} />
              <Route path="/admin/users/:userId" element={<UserDetailPage />} />
              </Route>
              
              <Route path="/admin-product" element={<AdminProduct />} />
              <Route path="/admin-order" element={<AdminOrder />} />
              <Route path="/admin-product-create" element={<AdminProductCreatePage />} />
<<<<<<< HEAD
              <Route path="/admin-product-update" element={<AdminProductUpdatePage />} />
              <Route path="/admin-review-list" element={<AdminReviewList />} />
=======
              <Route path="/admin-product-update/:id" element={<AdminProductUpdatePage />} />
>>>>>>> ce9db644dc4843e8361da3a2120d9694183579a0
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ScrollToTop>
      </Router>
    </ShopGlobalCommonContext.Provider>
  );
};

export default App;
