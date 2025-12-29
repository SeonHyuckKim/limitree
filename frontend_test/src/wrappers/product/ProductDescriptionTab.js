import PropTypes from "prop-types";
import clsx from "clsx";
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import { useContext, useState } from "react";
import { ShopGlobalCommonContext } from "../../App";

const ProductDescriptionTab = ({
  spaceBottomClass,
  productFullDesc,
  product,
}) => {
  const { getReviewsByProductId, addReview  } = useContext(ShopGlobalCommonContext);
  console.log("product:", product);
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  if (!product?.id) return null;
  const handleSubmitReview = (e) => {
  e.preventDefault();

  addReview({
    reviewId: Date.now(),
    productId: String(product.id),
    userId: "guest",
    userName: "익명",
    rating,
    content,
    createdAt: new Date().toISOString().slice(0, 10),
  });

  setRating(5);
  setContent("");
};
const productReviews = getReviewsByProductId(product.id);
  return (
    <div className={clsx("description-review-area", spaceBottomClass)}>
      <div className="container">
        <div className="description-review-wrapper">
          <Tab.Container defaultActiveKey="productDescription">
            <Nav variant="pills" className="description-review-topbar">
              <Nav.Item>
                <Nav.Link eventKey="additionalInfo">
                  Additional Information
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="productDescription">Description</Nav.Link>
              </Nav.Item>
               <Nav.Item>
              <Nav.Link eventKey="productReviews">
                Reviews ({productReviews.length})
              </Nav.Link>
              </Nav.Item>
            </Nav>
            <Tab.Content className="description-review-bottom">
              <Tab.Pane eventKey="additionalInfo">
                <div className="product-anotherinfo-wrapper">
                  <ul>
                    <li>
                      <span>Weight</span> 400 g
                    </li>
                    <li>
                      <span>Dimensions</span>10 x 10 x 15 cm{" "}
                    </li>
                    <li>
                      <span>Materials</span> 60% cotton, 40% polyester
                    </li>
                    <li>
                      <span>Other Info</span> American heirloom jean shorts pug
                      seitan letterpress
                    </li>
                  </ul>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="productDescription">
                {productFullDesc}
              </Tab.Pane>
              <Tab.Pane eventKey="productReviews">
                <div className="row">
                  <div className="col-lg-7">
                    <div className="review-wrapper">
                      {productReviews.length === 0 && (
                        <p>등록된 리뷰가 없습니다.</p>
                      )}

                      {productReviews.map((review) => (
                        <div className="single-review" key={review.reviewId}>
                          <div className="review-img">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                "/assets/img/testimonial/1.jpg"
                              }
                              alt={review.userName}
                            />
                          </div>

                          <div className="review-content">
                            <div className="review-top-wrap">
                              <div className="review-left">
                                <div className="review-name">
                                  <h4>{review.userName}</h4>
                                </div>

                                <div className="review-rating">
                                  {[...Array(5)].map((_, i) => (
                                    <i
                                      key={i}
                                      className={`fa fa-star${
                                        i < review.rating ? "" : "-o"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="review-bottom">
                              <p>{review.content}</p>
                              <small>{review.createdAt}</small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div className="ratting-form-wrapper pl-50">
                      <h3>Add a Review</h3>
                      <div className="ratting-form">
                        <form onSubmit={handleSubmitReview}>
                          <div className="star-box">
                            <span>Your rating:</span>
                            <div className="ratting-star">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <i
                                  key={star}
                                  className={`fa fa-star${star <= rating ? "" : "-o"}`}
                                  onClick={() => setRating(star)}
                                  style={{ cursor: "pointer" }}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              <div className="rating-form-style mb-10">
                                <input placeholder="Name" type="text" />
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="rating-form-style mb-10">
                                <input placeholder="Email" type="email" />
                              </div>
                            </div>
                            <div className="col-md-12">
                              <div className="rating-form-style form-submit">
                                <textarea
                                  placeholder="Message"
                                  value={content}
                                  onChange={(e) => setContent(e.target.value)}
                                />
                                <input type="submit" defaultValue="Submit" />
                              </div>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </div>
      </div>
    </div>
  );
};

ProductDescriptionTab.propTypes = {
  productFullDesc: PropTypes.string,
  spaceBottomClass: PropTypes.string,
};

export default ProductDescriptionTab;
