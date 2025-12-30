package com.itwill.cart;

import java.util.List;

import com.itwill.cart.dto.CartDtoMulti;
import com.itwill.cart.dto.CartDtoSingle;
import com.itwill.user.entity.User;

import jakarta.transaction.Transactional;

@Transactional
public interface CartService {
    String cartWriteSingle(CartDtoSingle cartDto) throws Exception;

    public List <CartDtoSingle> cartList(User user) throws Exception;

    /*
	 * cartItemId로삭제
	 */
	int cartDeleteCartItemId(String cartItemId) throws Exception;
    /*
	 * userId로삭제
	 */
	int cartDeleteUser(User user) throws Exception;    
}
