import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutThree from "../../layouts/LayoutThree";
import NewsletterTwo from "../../wrappers/newsletter/NewsletterTwo";

const HomeGridBanner = () => {
  return (
    <Fragment>
      <SEO
        titleTemplate="Grid Banner Home"
        description="Grid banner home of flone react minimalist eCommerce template."
      />
      <LayoutThree
        headerTop="visible"
        headerContainerClass="container-fluid"
        headerBorderStyle="fluid-border"
        headerPaddingClass="header-padding-2"
      >
        {/* grid banner */}
        <div className="product-area hm6-section-padding pb-80">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/banner/소파1.png"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 text-center position-1">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        SÖDERHAMN 쇠데르함 <br />
                        
                      </Link>
                    </h4>
                    </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/banner/암막커튼1.png"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 text-center position-1">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        ROSENMANDEL 로센만델 <br />
                        
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/banner/수납장1.png"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 text-center position-3">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        LIXHULT 릭스훌트 <br />
                        
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/banner/공기청정기1.png"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 product-content-center position-2">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        STARKVIND 스타르크빈드 <br />
                        
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/product/hm6-pro-5.jpg"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 product-content-center position-2">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        T- Shirt And <br />
                        Jeans
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/product/hm6-pro-6.jpg"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 product-content-center position-2">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        T- Shirt And <br />
                        Jeans
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/product/hm6-pro-7.jpg"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 product-content-center position-2">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        T- Shirt And <br />
                        Jeans
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="product-wrap-4 mb-20">
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        "/assets/img/product/hm6-pro-8.jpg"
                      }
                      alt=""
                    />
                  </Link>
                  <div className="product-content-4 product-content-center position-2">
                    <h4>
                      <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                        T- Shirt And <br />
                        Jeans
                      </Link>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* newsletter */}
        <NewsletterTwo spaceBottomClass="pb-100" />
      </LayoutThree>
    </Fragment>
  );
};

export default HomeGridBanner;
