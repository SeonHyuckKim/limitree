package com.itwill.user;

import com.itwill.user.dto.CartDto;
import jakarta.transaction.Transactional;

@Transactional
public interface CartService {
    //List<CartDto> findCartByUserId(User user) throws Exception;
    Long cartWrite(CartDto cartDto) throws Exception;
}
