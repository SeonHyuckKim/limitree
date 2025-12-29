package com.itwill.cart;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lombok.Builder;


import com.itwill.cart.dto.CartDtoSingle;
import com.itwill.cart.entity.Cart;
import com.itwill.cart.repository.CartRepository;

import jakarta.transaction.Transactional;

@Builder
@Service
public class CartServiceImpl implements CartService{
    @Autowired
    private CartRepository cartRepository;

    @Override
    @Transactional
    public String cartWriteSingle(CartDtoSingle cartDtoSingle) throws Exception {
      /* 
        System.out.println("########################CartDtoSingle.getCartItemId    :::: " + cartDtoSingle.getCartItemId());
        Cart cartEntity = Cart.toEntitySingle(cartDtoSingle);

        //String cartItemId = cartRepository.save(cartEntity);
        cartRepository.save(cartEntity);
        String cartItemId = cartEntity.getCartItemId();
      return cartItemId;
      */

      Cart cartEntity = Cart.toEntitySingle(cartDtoSingle);

      if (cartEntity.getCartItemId() == null || cartEntity.getCartItemId().isBlank()) {
          cartEntity.setCartItemId(UUID.randomUUID().toString());
      }

      Cart saved = cartRepository.save(cartEntity);
      return saved.getCartItemId();
   
    }
    /*

    @Override
    public List<CartDto> findCartByUserId(User user) throws Exception {
        List<Cart> cartEntities = cartRepository.findByUserId(user);
            
            // 2. 여러 개의 데이터를 처리하기 위해 List 형태로 변환하여 반환
            return cartEntities.stream()
                    .map(CartDto::toDto)
                    .collect(Collectors.toList());
}
                     */
}
