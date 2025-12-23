
export const BACKEND_SERVER = "http://localhost:8080";

export const productInsertAction = async (sendJsonObject) => {
  const response = await fetch(`${BACKEND_SERVER}/product`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(sendJsonObject),
  });
  const responseJsonObject = await response.json();
  console.log(">>> productApi.productInsertAction()-->response:", responseJsonObject);
  return responseJsonObject;
};

/* export const productListAction = async () => {
  const response = await fetch(`${BACKEND_SERVER}/product/list`, {
    method: "GET"
  });
  const products = await response.json();
  console.log(">>> productApi.productListAction():", products.data); // data 추가 
  return products.data; // data 추가 
}; */
export const productListAction = async () => {
  const response = await fetch(`${BACKEND_SERVER}/product/list`, {
    method: "GET"
  });
  const products = await response.json();
  console.log(products.data);
  
  // 백엔드 데이터를 프론트 형식으로 변환
  const transformedProducts = products.data.map(p => ({
    id: String(p.pno),
    name: p.pname,
    price: p.pprice,
    image: [p.pimage],
    description: p.pdesc,
    stock: p.pcnt,
    category: ["가구"],  // 기본값
    tag: ["침대"],       // 기본값
    rating: 1,     // 기본값
    saleCount: 1,  // 기본값
    discount: 1,   // 기본값
    new: false     // 기본값
  }));
  
  return transformedProducts;

};