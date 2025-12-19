import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import clsx from "clsx";
import MenuCart from "./sub-components/MenuCart";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import * as userApi from "../../api/userApi";
import { UserContext } from "../../App";
import { removeCookie } from "../../util/cookieUtil";

const IconGroup = ({ iconWhiteClass }) => {
  const { loginStatus, setLoginStatus } = useContext(UserContext);
  const userLogoutAction = async () => {
    const responseJsonObject = await userApi.userLogoutAction();
    setLoginStatus({
      isLogin: false,
      loginUser: {},
    });
    removeCookie("member");
  };

  const { t } = useTranslation();
  const handleClick = (e) => {
    e.currentTarget.nextSibling.classList.toggle("active");
  };

  const triggerMobileMenu = () => {
    const offcanvasMobileMenu = document.querySelector(
      "#offcanvas-mobile-menu"
    );
    offcanvasMobileMenu.classList.add("active");
  };
  const { compareItems } = useSelector((state) => state.compare);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { cartItems } = useSelector((state) => state.cart);

  return (
    <div className={clsx("header-right-wrap", iconWhiteClass)}>
      <div className="same-style account-setting d-none d-lg-block">
        <button
          className="account-setting-active"
          onClick={(e) => handleClick(e)}
        >
          <i className="pe-7s-user-female" />
        </button>
        <div className="account-dropdown">
          <ul>
            {!loginStatus.isLogin ? (
              <>
                {/* 로그인전 start*/}
                <li>
                  <Link to={process.env.PUBLIC_URL + "/login-register"}>
                    {t("Login")}
                  </Link>
                </li>
                <li>
                  <Link to={process.env.PUBLIC_URL + "/login-register"}>
                    {t("Register")}
                  </Link>
                </li>
                {/* 로그인전 end */}
              </>
            ) : (
              <>
                {/*로그인후 start */}
                <li>
                  <Link to={""}>{loginStatus.loginUser.userId} 님</Link>
                </li>
                <li>
                  <Link
                    to={
                      process.env.PUBLIC_URL +
                      `/my-account/`
                    }
                  >
                    {t("my account")}
                  </Link>
                </li>
                <li>
                  <Link to={""} onClick={userLogoutAction}>
                    로그아웃
                  </Link>
                </li>
                {/*로그인후 end */}
              </>
            )}
          </ul>
        </div>
      </div>
      <div className="same-style header-compare">
        <Link to={process.env.PUBLIC_URL + "/compare"}>
          <i className="pe-7s-shuffle" />
          <span className="count-style">
            {compareItems && compareItems.length ? compareItems.length : 0}
          </span>
        </Link>
      </div>
      <div className="same-style header-wishlist">
        <Link to={process.env.PUBLIC_URL + "/wishlist"}>
          <i className="pe-7s-like" />
          <span className="count-style">
            {wishlistItems && wishlistItems.length ? wishlistItems.length : 0}
          </span>
        </Link>
      </div>
      <div className="same-style cart-wrap d-none d-lg-block">
        <button className="icon-cart" onClick={(e) => handleClick(e)}>
          <i className="pe-7s-shopbag" />
          <span className="count-style">
            {cartItems && cartItems.length ? cartItems.length : 0}
          </span>
        </button>
        {/* menu cart */}
        <MenuCart />
      </div>
      <div className="same-style cart-wrap d-block d-lg-none">
        <Link className="icon-cart" to={process.env.PUBLIC_URL + "/cart"}>
          <i className="pe-7s-shopbag" />
          <span className="count-style">
            {cartItems && cartItems.length ? cartItems.length : 0}
          </span>
        </Link>
      </div>
      <div className="same-style mobile-off-canvas d-block d-lg-none">
        <button
          className="mobile-aside-button"
          onClick={() => triggerMobileMenu()}
        >
          <i className="pe-7s-menu" />
        </button>
      </div>
    </div>
  );
};

IconGroup.propTypes = {
  iconWhiteClass: PropTypes.string,
};

export default IconGroup;
