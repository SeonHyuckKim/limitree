import React, { Suspense, lazy, useEffect, useState } from "react";
import ScrollToTop from "./helpers/scroll-top";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import KakaoRedirectPage from "./kakaopage/KakaoRedirectPage";
import { userLoginCheck } from "./util/loginCheck";

// 백앤드 서버로부터 상품 리스트 가져오기 위한 imports (선혁 추가)
import { useDispatch } from 'react-redux';
import { setProducts } from './store/slices/product-slice';
import { productListAction } from './api/productApi';
/********************************************************** */
// home pages
const HomeGridBanner = lazy(() => import("./pages/home/HomeGridBanner"));
// shop pages
const ShopGridStandard = lazy(() => import("./pages/shop/ShopGridStandard"));
const ShopGridFilter = lazy(() => import("./pages/shop/ShopGridFilter"));
const ProductFixedImage = lazy(() =>
  import("./pages/shop-product/ProductFixedImage")
);
// other pages
const About = lazy(() => import("./pages/other/About"));
const Contact = lazy(() => import("./pages/other/Contact"));
const MyAccount = lazy(() => import("./pages/other/MyAccount"));
const LoginRegister = lazy(() => import("./pages/other/LoginRegister"));
const Cart = lazy(() => import("./pages/other/Cart"));
const Wishlist = lazy(() => import("./pages/other/Wishlist"));
const Compare = lazy(() => import("./pages/other/Compare"));
const Checkout = lazy(() => import("./pages/other/Checkout"));
const NotFound = lazy(() => import("./pages/other/NotFound"));

export const UserContext = React.createContext(null);


const App = () => {
   const [loginStatus, setLoginStatus] = useState({
    isLogin: false,
    loginUser: {}
  });
    const dispatch = useDispatch(); // 선혁 추가 

   useEffect(() => {
    (async () => {
      const { isLogin, member } = userLoginCheck();
      setLoginStatus({
        isLogin,
        loginUser: member
      });
      // 선혁 추가 - App.js 실행하는 동시에 서버로부터 상품 리스트들을 가져옵니다. 
      const products = await productListAction();
      dispatch(setProducts(products));
      /******** ****************************************************/
    })();
  }, []);
  console.log(">>> App.jsx update")
  console.log(">>> App.jsx loginStatus:", loginStatus);
  return (
    <UserContext.Provider value={{ loginStatus, setLoginStatus }}>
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
              <Route
                path={process.env.PUBLIC_URL + "/"}
                element={<HomeGridBanner/>}
              />

              {/* Homepages */}
              <Route
                path={process.env.PUBLIC_URL + "/home-grid-banner"}
                element={<HomeGridBanner/>}
              />
              {/* Shop pages */}
              <Route
                path={process.env.PUBLIC_URL + "/shop-grid-standard"}
                element={<ShopGridStandard/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/shop-grid-filter"}
                element={<ShopGridFilter/>}
              />
              {/* Shop product pages */}
   
              <Route
                path={process.env.PUBLIC_URL + "/product-fixed-image/:id"}
                element={<ProductFixedImage/>}
              /> 
              {/* Other pages */}
              <Route
                path={process.env.PUBLIC_URL + "/about"}
                element={<About/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/contact"}
                element={<Contact/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/my-account"}
                element={<MyAccount/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/login-register"}
                element={<LoginRegister/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/cart"}
                element={<Cart/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/wishlist"}
                element={<Wishlist/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/compare"}
                element={<Compare/>}
              />
              <Route
                path={process.env.PUBLIC_URL + "/checkout"}
                element={<Checkout/>}
              /> 
              <Route
                path={process.env.PUBLIC_URL + "/member/kakao"}
                element={<KakaoRedirectPage/>}
              /> 
              <Route
                path={process.env.PUBLIC_URL + "/"}
                element={<KakaoRedirectPage/>}
              /> 
              <Route path="*" element={<NotFound/>} />
            </Routes>
          </Suspense>
        </ScrollToTop>
      </Router>
      </UserContext.Provider>
  );
};

export default App;