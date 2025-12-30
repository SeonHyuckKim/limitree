const BACKEND_SERVER = "http://localhost:8080";

/*
  특정 상품의 리뷰 목록 조회
  GET /products/{productId}/reviews
*/
export const reviewListByProductAction = async (productId) => {
  const response = await fetch(
    `${BACKEND_SERVER}/product/${productId}/reviews`,
    {
      method: "GET",
    }
  );

  if (!response.ok) {
    throw new Error("리뷰 목록 조회 실패");
  }

  return await response.json();
};
