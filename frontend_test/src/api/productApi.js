const BACKEND_SERVER='http://localhost:8080';

export const productListAction = async () => {
  const response = await fetch(`${BACKEND_SERVER}/product/list`, {
    method: "GET"

  });
  return await response.json();
};