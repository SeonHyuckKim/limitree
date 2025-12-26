


export const BACKEND_SERVER = "http://localhost:8080";

export const cartWriteAction = async (sendJsonObject) => {
  console.log("sendJsonObject    " , sendJsonObject);
  const response = await fetch(`${BACKEND_SERVER}/cart`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(sendJsonObject),
  });
  const responseJsonObject = await response.json();
  console.log(">>> userApi.userWriteAction()-->response:", responseJsonObject);
  return responseJsonObject;
};