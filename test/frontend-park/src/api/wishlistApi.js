const BACKEND_SERVER='http://localhost:8080';


//wishlist 저장
export const wishlisttWriteAction = async (sendJsonObject)=>{
    const response= await fetch(`${BACKEND_SERVER}/wishlist`,{
        method:'POST',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(sendJsonObject)
    });
    const resultJsonObject=await response.json();
    return resultJsonObject;
}



export const wishlisList=async(userId)=>{
	const response= await fetch(`${BACKEND_SERVER}/wishlist/${userId}`);
	const responseJsonObject= await response.json();
	return responseJsonObject;
}

export const wishlistDeleteWishlistId=async(wishlistId)=>{
	const response= await fetch(`${BACKEND_SERVER}/wishlist/${wishlistId}`,
    {
        method:"DELETE"
    });
    const responseJsonObject= await response.json();
	return responseJsonObject;
}


export const wishlistDeleteUserId=async(userId)=>{
	const response= await fetch(`${BACKEND_SERVER}/wishlists/${userId}`,
    {
        method:"DELETE"
    });
    const responseJsonObject= await response.json();
	return responseJsonObject;
}

