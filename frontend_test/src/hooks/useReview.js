import { useState } from "react";
import reviewsData from "../data/reviews.json";
// import * as reviewApi from "../api/reviewApi";  // 나중에 사용

export const useReview = () => {
  const [reviews, setReviews] = useState(reviewsData);

  /* 상품별 리뷰 조회 */
  const getReviewsByProductId = (productId) => {
    return reviews.filter(
      (review) => String(review.productId) === String(productId)
    );
  };

  /* 리뷰 추가 */
  const addReview = (review) => {
    // ⭐ 지금 (프론트 only)
    setReviews((prev) => [...prev, review]);

    // ⭐ 나중에 Spring 연결 시 ↓↓↓
    // await reviewApi.createReview(review);
  };

  return {
    reviews,
    getReviewsByProductId,
    addReview,
  };
};