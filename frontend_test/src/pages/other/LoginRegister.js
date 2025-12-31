import React, { Fragment, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; 
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import Breadcrumb from "../../wrappers/breadcrumb/Breadcrumb";
import { useUserContext } from "../../context/UserContext";


const LoginRegister = () => {
  let { pathname } = useLocation();
  const navigate = useNavigate(); // ★ 변경
  const { login, loading, userWriteAtion } = useUserContext(); // ★ 변경
  const [ userId, setUserId] = useState("");     // ★ 변경
  const [ password, setPassword] = useState(""); // ★ 변경
  const [ password2, setPassword2] = useState(""); // ★ 변경
  const [ name, setName] = useState(""); // ★ 변경
  const [ email, setEmail] = useState(""); // ★ 변경


  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login({ userId, password });
    if (success) {
      navigate("/"); // 로그인 성공 시 이동
    }
  };
  const handleWriteAction = async (e) => {
    e.preventDefault();
    const success = await userWriteAtion({ userId, password ,password2,name,email});
    if (success) {
      navigate("/"); // 로그인 성공 시 이동
    }
  };


  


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
            {label: "Home", path: process.env.PUBLIC_URL + "/" },
            {label: "Login Register", path: process.env.PUBLIC_URL + pathname }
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
                          <h4>Login</h4>
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="register">
                          <h4>Register</h4>
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content>
                      <Tab.Pane eventKey="login">
                        <div className="login-form-container">
                          <div className="login-register-form">
                            <form onSubmit={handleLogin}>
                             <input
                                  type="text"
                                  placeholder="Id"
                                  value={userId}                         // ★ 변경
                                  onChange={(e) => setUserId(e.target.value)} // ★ 변경
                                />
                              <input
                                type="password"
                                placeholder="Password"
                                value={password}                          // ★ 변경
                                onChange={(e) => setPassword(e.target.value)} // ★ 변경
                              />
                              <div className="button-box">
                                <div className="login-toggle-btn">
                                  <input type="checkbox" />
                                  <label className="ml-10">Remember me</label>
                                  <Link to={process.env.PUBLIC_URL + "/"}>
                                    Forgot Password?
                                  </Link>
                                </div>
                                <button type="submit" disabled={loading}>
                                  <span>{loading ? "Logging in..." : "Login"}</span>
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </Tab.Pane>
                      <Tab.Pane eventKey="register">
                        <div className="login-form-container">
                          <div className="login-register-form">
                            <form onSubmit={handleWriteAction}>
                              <input
                                type="text"
                                name="id"
                                placeholder="Id"
                                 onChange={(e) => setUserId(e.target.value)}
                              />
                              <input
                                type="password"
                                name="password1"
                                placeholder="Password"
                                 onChange={(e) => setPassword(e.target.value)}
                              />
                              <input
                                type="password"
                                name="password2"
                                placeholder="Password"
                                 onChange={(e) => setPassword2(e.target.value)}
                              />
                              <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                 onChange={(e) => setName(e.target.value)}
                              />
                              <input
                                name="email"
                                placeholder="Email"
                                type="email"
                                 onChange={(e) => setEmail(e.target.value)}
                              />
                              <div className="button-box">
                                <button type="submit" disabled={loading}>
                                  <span>Register</span>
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
