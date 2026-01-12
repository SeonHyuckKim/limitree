const BACKEND_SERVER='http://localhost:8080';


export const addToCompareAction = async (sendJsonObject) => {
  const response = await fetch(`${BACKEND_SERVER}/compare/add`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(sendJsonObject)
  });
  return await response.json();
  };


  
  export const compareList = async(userId)=>{
    const response = await fetch(`${BACKEND_SERVER}/compare/${userId}`);
    return await response.json();
  }

  export const compareDeleteCompareId=async(compareId)=>{
	const response= await fetch(`${BACKEND_SERVER}/compare/delete/${compareId}`,
    {
        method:"DELETE"
    });
    const responseJsonObject= await response.json();
	return responseJsonObject;
}

export const compareDeleteByUserId = async(userId)=>{
  const response = await fetch(`${BACKEND_SERVER}/compare/user/${userId}`,
    {
    method:"DELETE"
});
const responseJsonObject = await response.json();
return responseJsonObject;
}

