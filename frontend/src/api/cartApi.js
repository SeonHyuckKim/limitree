

import { getCookie, removeCookie } from "../util/cookieUtil";
import * as ResponseStatusCode from "../api/ResponseStatusCode";
import * as ResponseMessage from "../api/ResponseMessage";
export const BACKEND_SERVER = "http://localhost:8080";

export const cartWriteAction = async (sendJsonObject) => {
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