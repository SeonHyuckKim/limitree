import React, { Fragment, useContext, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; 
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import Breadcrumb from "../../wrappers/breadcrumb/Breadcrumb";
import { useTranslation } from "react-i18next";
import * as userApi from "../../api/userApi";
import * as ResponseStatusCode from "../../api/ResponseStatusCode";
import * as ResponseMessage from "../../api/ResponseMessage";
import { setCookie } from "../../util/cookieUtil";
import { UserContext } from "../../App";
import KakaoLoginComponent from "../../components/KakaoLoginComponent";

const LoginRegister = () => {
  const { t } = useTranslation();
  let { pathname } = useLocation();
    const { loginStatus, setLoginStatus } = useContext(UserContext);
  const loginFormRef = useRef();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    userId: "",
    password: "",
    name: "",
    email: ""
  });
  const [message, setMessage] = useState({
    id: "",
    password: ""
  });
  const handleChangeLoginForm = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };
  const userLoginAction = async () => {
    const f = loginFormRef.current;
    if (f.userId.value === "") {
      alert("사용자아이디를 입력하세요");
      f.userId.focus();
      return;
    }
    if (f.password.value === "") {
      alert("비밀번호를 입력하세요"); 
      f.password.focus();
      return;
    }
    const responseJsonObject = await userApi.userLoginAction(user);
    console.log("UserLoginFormPage response:", responseJsonObject);
    switch (responseJsonObject.status) {
      case ResponseStatusCode.LOGIN_SUCCESS:
        setCookie("member", JSON.stringify(responseJsonObject.data), 1);
        
        setLoginStatus({
          isLogin: true,
          loginUser: responseJsonObject.data
        });
        navigate("/");
        break;
      case ResponseStatusCode.LOGIN_FAIL_NOT_FOUND_USER:
        setMessage({
          id: ResponseMessage.LOGIN_FAIL_NOT_FOUND_USER
        });
        break;
      case ResponseStatusCode.LOGIN_FAIL_PASSWORD_MISMATCH_USER:
        setMessage({
          password: ResponseMessage.LOGIN_FAIL_PASSWORD_MISMATCH_USER
        });
        break;
          default:
         alert("알 수 없는 로그인 오류가 발생했습니다.");
    }
  }
  const userWriteAction = async () => {
    const f = loginFormRef.current;
    if (f.userId.value === "") {
      alert("사용자 아이디를 입력하세요");
      f.userId.focus();
      return;
    }
    if (f.password.value === "") {
      alert("비밀번호를 입력하십시요.");
      f.password.focus();
      return;
    }
    if (f.email.value === "") {
      alert("이메일 주소를 입력하십시요.");
      f.email.focus();
      return;
    }
    const responseJsonObject = await userApi.userWriteAction(user);
    console.log(">>> UserWriteFormPage response:", responseJsonObject);
    switch (responseJsonObject.status) {
      case ResponseStatusCode.CREATED_USER:
        navigate(`/`) 
        break;
      case ResponseStatusCode.CREATE_FAIL_EXISTED_USER:
        setMessage(ResponseMessage.CREATE_FAIL_EXISTED_USER);
        break; 
    }

  }
  return (
    <Fragment>
      <SEO
        titleTemplate="Login"
        description="Login page of flone react minimalist eCommerce template."
      />
      <LayoutOne headerTop="visible">
        {/* breadcrumb */}
        <Breadcrumb 
          pages={[
            {label: t("home"), path: process.env.PUBLIC_URL + "/" },
            {label: t("Login Register"), path: process.env.PUBLIC_URL + pathname }
          ]} 
        />
        <div className="login-register-area pt-100 pb-100">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-12 ms-auto me-auto">
                <div className="login-register-wrapper">
                  <Tab.Container defaultActiveKey="login">
                    <Nav variant="pills" className="login-register-tab-list">
                      <Nav.Item>
                        <Nav.Link eventKey="login">
                          <h4>{t("Login")}</h4>
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="register">
                          <h4>{t("Register")}</h4>
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content>
                      <Tab.Pane eventKey="login">
                        <div className="login-form-container">
                          <div className="login-register-form">
                            <form ref={loginFormRef}  >
                              <input
                                type="text"
                                name="userId"
                                placeholder={t("Username")}
                                value={user.userId}
                                onChange={handleChangeLoginForm}
                              />
                              <font color="red" id="idMessage">
                              {message.id}
                              </font>
                              <input
                                type="password"
                                name="password"
                                placeholder={t("Password")}
                                 value={user.password}
                                 onChange={handleChangeLoginForm}
                              />
                              <font color="red" id="passwordMessage">
                              {message.password}
                              </font>
                              <div className="button-box">
                                <div className="login-toggle-btn">
                                  <input type="checkbox" />
                                  <label className="ml-10">{t("Remember me")}</label>
                                  <Link to={process.env.PUBLIC_URL + "/"}>
                                    {t("Forgot Password?")}
                                  </Link>
                                </div>
                                <button type="button"  onClick={userLoginAction}>
                                  <span>{t("Login")}</span>
                                </button>
                                <button type="button" className="kakao-button-box">
                                 <KakaoLoginComponent />
                                </button>
                              </div>
                              
                            </form>
                          </div>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane eventKey="register">
                        <div className="login-form-container">
                          <div className="login-register-form">
                            <form ref={loginFormRef}>
                              <input
                                type="text"
                                name="userId"
                                placeholder={t("Username")}
                                value={user.userId}
                                onChange={handleChangeLoginForm}
                              />
                              <input
                                type="password"
                                name="password"
                                placeholder={t("Password")}
                                 value={user.password}
                                 onChange={handleChangeLoginForm}
                              />
                              <input
                                type="email"
                                 name="email"
                                placeholder={t("Email")}
                                 value={user.email}
                                 onChange={handleChangeLoginForm}
                              />
                              <div className="button-box">
                                <button type="button"  onClick={userWriteAction}>
                                  <span>{t("Register")}</span>
                                </button>
                              </div>               

                            </form>
                          </div>
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

 export default LoginRegister;
