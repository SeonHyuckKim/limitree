import PropTypes from "prop-types";
import clsx from "clsx";
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import { useState } from "react";
import { useReview } from "../../hooks/useReview";

const ProductDescriptionTab = ({
  spaceBottomClass,
  productFullDesc,
  product,
}) => {
    const productId = product?.id;

  // ⭐ 선택한 상품 id로 리뷰 조회
  const { reviews: productReviews, addReview } = useReview(product.id);
 // ⭐ 선택한 상품 id로 리뷰 조회
//const { reviews: productReviews, createReview } = useReview(product.id);


  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  //const [review, setReview] = useState("");

  // ⭐ product 없으면 렌더링 X
  if (!productId) return null;

  // ⭐ 리뷰 등록
  

  const handleSubmitReview = (e) => {
    e.preventDefault();

  const newReview = {
  reviewId: "",
  productId,
  userId: "guest",
  userName: "익명",
  rating:rating,
  content,
  createdAt: new Date().toISOString().slice(0, 10),
  };

  addReview(newReview);
  console.log("방금 추가한 리뷰:", newReview);
    setRating(5);
    setContent("");
  };
  
 /*
 const handleSubmitReview = (e) => {
  e.preventDefault();

  setReview({
    reviewId: null,          
    productId: productId,          
    userId: null,               
    userName: null,
    rating: rating,                
    content: content,             
    createdAt: new Date().toISOString().slice(0, 10)

  });  
console.log("헤이 review :: ", review);
  createReview(review);

  setRating(5);
  setContent("");
};
*/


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
                <Nav.Link eventKey="productDescription">
                  Description
                </Nav.Link>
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
                  <div style={{ textAlign: "center", padding: "20px" }}>
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        (product.additionalInfoImage ||
                          "/assets/img/product/fashion/1.jpg")
                      }
                      alt="Additional Information"
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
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
                        <div
                          className="single-review"
                          key={review.reviewId}
                        >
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
                                <h4>{review.username || review.userName}</h4>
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
                      <form onSubmit={handleSubmitReview}>
                        <div className="star-box">
                          <span>Your rating:</span>
                          <div className="ratting-star">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <i
                                key={star}
                                className={`fa fa-star${
                                  star <= rating ? "" : "-o"
                                }`}
                                onClick={() => setRating(star)}
                                style={{ cursor: "pointer" }}
                              />
                            ))}
                          </div>
                        </div>

                        <textarea
                          placeholder="Message"
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                        />
                        <input type="submit" value="Submit" />
                      </form>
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
