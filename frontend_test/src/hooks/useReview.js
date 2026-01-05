/*
import { useEffect, useState } from "react";
import * as reviewApi from "../api/reviewApi";
import { useUserContext } from '../context/UserContext';
import cogoToast from "cogo-toast";

export const useReview = (productId) => {
  const { loginUser } = useUserContext();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = loginUser?.userId;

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

/*
  const addReview = (review) => {
     if (!userId) {
          cogoToast.info('로그인해주세요.', { position: 'bottom-left' });
          return;
        }
    setReviews((prev) => [...prev, review]);

  };

  return {
    reviews,
    loading,
    addReview,
  };
};
*/


import { useEffect, useState } from "react";
import * as reviewApi from "../api/reviewApi";
import { useUserContext } from "../context/UserContext";
import cogoToast from "cogo-toast";

export const useReview = (productId) => {
  const { loginUser } = useUserContext();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = loginUser?.userId;
  const username = loginUser?.username; // ⭐ 중요

  /* 리뷰 조회 */
  useEffect(() => {
    if (!productId) return;

    const fetchReviews = async () => {
      try {
        const data = await reviewApi.reviewListByProductAction(productId);
        setReviews(data);
      } catch (error) {
        console.error("리뷰 조회 실패", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  /* ⭐ 리뷰 작성 (DB 저장) */
  const createReview = async ({     productId, rating, content}) => {
    if (!userId) {
      cogoToast.info("로그인해주세요.", { position: "bottom-left" });
      return;
    }

    try {
      console.log("1여기얌");
      const savedReview = await reviewApi.createReviewAction({
        reviewId : null,
        productId : productId, 
        userId : userId,        // 🔥 익명 해결 핵심
        username : loginUser.username,      // 🔥 닉네임 표시용
        rating: rating,
        content : content,
      });

      alert("2여기얌");
      // 화면 즉시 반영
      setReviews((prev) => [...prev, savedReview]);
      cogoToast.success("리뷰가 등록되었습니다.");
    } catch (error) {
      console.error("리뷰 등록 실패", error);
      cogoToast.error("리뷰 등록 실패");
    }
  };

  return {
    reviews,
    loading,
    createReview, // ⭐ addReview 대신 이거 사용
  };
};
