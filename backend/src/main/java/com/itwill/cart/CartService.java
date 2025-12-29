package com.itwill.cart;

import com.itwill.cart.dto.CartDtoSingle;

import jakarta.transaction.Transactional;

@Transactional
public interface CartService {
    String cartWriteSingle(CartDtoSingle cartDto) throws Exception;
}
