import { useEffect, useState } from "react";
import * as reviewApi from "../api/reviewApi";

export const useReview = (productId) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;

    const fetchReviews = async () => {
      try {
        const data = await reviewApi.reviewListByProductAction(productId);
        setReviews(data); // ⭐ 핵심
        console.log("3213123123",data);
      } catch (error) {
        console.error("리뷰 조회 실패", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]); // ⭐ 반드시 productId

  /* 리뷰 추가 (프론트 상태) */
  const addReview = (review) => {
    setReviews((prev) => [...prev, review]);
  };

  return {
    reviews,
    loading,
    addReview,
  };
};
