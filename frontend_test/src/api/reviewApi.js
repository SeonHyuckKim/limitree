//const BACKEND_SERVER = "http://localhost:8080";

/*
  특정 상품의 리뷰 목록 조회
  GET /products/{productId}/reviews
*/
/*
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
*/
const BACKEND_SERVER = "http://localhost:8080";

/*
  특정 상품의 리뷰 목록 조회
  GET /product/{productId}/reviews
*/
export const reviewListByProductAction = async (productId) => {
  const response = await fetch(
    `${BACKEND_SERVER}/products/${productId}/reviews`,
    {
      method: "GET",
    }
  );

  if (!response.ok) {
    throw new Error("리뷰 목록 조회 실패");
  }

  return await response.json();
};

/*
  ⭐ 리뷰 작성
  POST /product/{productId}/reviews
*/
export const createReviewAction = async (sendJsonObject,productId)=>{
  console.log("####################", sendJsonObject);
    const response= await fetch(`${BACKEND_SERVER}/products/${sendJsonObject.productId}/reviews/write`,{
        method:'POST',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(sendJsonObject)
    });
    const resultJsonObject=await response.json();
    console.log("resultJsonObject     :::::" , resultJsonObject);
    
    return resultJsonObject;
  }