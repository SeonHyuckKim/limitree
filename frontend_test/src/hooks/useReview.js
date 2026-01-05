
import { useEffect, useState } from "react";
import * as reviewApi from "../api/reviewApi";
import { useUserContext } from '../context/UserContext';
import cogoToast from "cogo-toast";

export const useReview = (productId) => {
  const { loginUser } = useUserContext();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState("");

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


  const addReview = (review) => {
     if (!userId) {
          cogoToast.info('로그인해주세요.', { position: 'bottom-left' });
          return;
        }
      const newReview = {
        ... review,
        userId: userId,
        userName: loginUser.name
      };
      reviewApi.createReviewAction(newReview);
      console.log("ㅕ기까지 완씀  " , newReview);
    setReviews((prev) => [...prev, review]);

  };

  return {
    reviews,
    loading,
    addReview,
  };
};

/*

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

  /* 리뷰 조회 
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

  /* ⭐ 리뷰 작성 (DB 저장) 
  const createReview = async (review) => {
    if (!userId) {
      cogoToast.info("로그인해주세요.", { position: "bottom-left" });
      return;
    }
    console.log("리뷰 작성 유저 아이디:", review);
    try {
      const sendData = {
          ...review,
          userId: userId,
          username: loginUser.username
        };      
        console.log("헤이 sendData :: ", sendData);
        const savedReview = await reviewApi.createReviewAction(sendData);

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
*/
