package com.itwill.cart;

import org.springframework.stereotype.Service;

import com.itwill.cart.dto.CartDto;

import jakarta.transaction.Transactional;

@Transactional
public interface CartService {
    //List<CartDto> findCartByUserId(User user) throws Exception;
    Long cartWrite(CartDto cartDto) throws Exception;
}
