import axios from "axios";
const BACKEND_SERVER = 'http://localhost:8080';
const prefix = `${BACKEND_SERVER}/cart`
/*
1. GET  	/guests       		: 방명록리스트  (모든데이타요청)
2. GET  	/guests/{guestNo}   : 방명록상세보기(guestNo 데이타를요청)
3. POST 	/guests  	  		: 방명록쓰기	(데이타추가)
4. PUT  	/guests/{guestNo} 	: 방명록수정    (guestNo 데이타를수정)
5. DELETE 	/guests/{guestNo}	: 방명록삭제	(guestNo 데이타를삭제)
 */
export const guestList = async () => {
  const response = await axios.get(`${prefix}`, {});
  return response.data;
};
export const guestView = async (guestNo) => {
  const response = await axios.get(`${prefix}/${guestNo}`);
  return response.data;
};

export const cartWriteAction = async (sendJsonOject) => {
  const response = await axios.post(`${prefix}`, sendJsonOject, {
    headers: {
      "Content-type": "application/json",
    },
  });
  return response.data;
};

export const guestModifyAction = async (sendJsonOject) => {
    const response=await axios.put(
            `${prefix}/${sendJsonOject.guestNo}`,
            sendJsonOject,
            {
                headers:{
                    "Content-Type":"application/json"
                }
            }
        );
    return response.data;

};

export const guestRemoveAction = async (guestNo) => {
  const response = await axios.delete(`${prefix}/${guestNo}`);
  return response.data;
};

