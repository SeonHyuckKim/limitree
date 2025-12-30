const BACKEND_SERVER='http://localhost:8080';


//카트 저장
export const cartWriteAction = async (sendJsonObject)=>{
    const response= await fetch(`${BACKEND_SERVER}/cart`,{
        method:'POST',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(sendJsonObject)
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}

export const cartList=async(userId)=>{
	const response= await fetch(`${BACKEND_SERVER}/carts/${userId}`);
	const responseJsonObject= await response.json();
	return responseJsonObject;
}

export const cartDeleteCartItemId=async(cartItemId)=>{
	const response= await fetch(`${BACKEND_SERVER}/cart/${cartItemId}`,
    {
        method:"DELETE"
    });
    const responseJsonObject= await response.json();
	return responseJsonObject;
}


export const cartDeleteUserId=async(userId)=>{
	const response= await fetch(`${BACKEND_SERVER}/carts/${userId}`,
    {
        method:"DELETE"
    });
    const responseJsonObject= await response.json();
	return responseJsonObject;
}

export const cartModifyCartItemId = async (CartItemId)=>{
    const response= await fetch(`${BACKEND_SERVER}/cart/${CartItemId}`,{
        method:'PUT',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(CartItemId)
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}
export const userLoginCheck=async()=>{
    const response= await fetch(`${BACKEND_SERVER}/user/login`,{
        method:'GET'
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}

export const userLogoutAction=async()=>{
    const response= 
    	await fetch(`${BACKEND_SERVER}/user/logout`,{
        method:'GET'
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}
export const userLoginAction=async(sendJsonObject)=>{
    const response= await fetch(`${BACKEND_SERVER}/user/login`,{
        method:'POST',
        headers:{
            'Content-type':'application/x-www-form-urlencoded'
        },
        body:`userId=${sendJsonObject.userId}&password=${sendJsonObject.password}`
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}
