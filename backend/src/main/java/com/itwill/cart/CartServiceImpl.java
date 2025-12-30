package com.itwill.cart;

import java.util.ArrayList;
import java.util.List;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lombok.Builder;

import com.itwill.cart.dto.CartDtoMulti;
import com.itwill.cart.dto.CartDtoSingle;
import com.itwill.cart.entity.Cart;
import com.itwill.cart.repository.CartRepository;
import com.itwill.user.entity.User;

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
      System.out.println("########################CartEntity.getQuantity    :::: " + cartEntity.getQuantity());
      Cart saved = cartRepository.save(cartEntity);
      return saved.getCartItemId();
   
    }


    @Override
    @Transactional
    //public CartDtoMulti cartList(User user) throws Exception {
    public List <CartDtoSingle> cartList(User user) throws Exception {
      List <Cart> carts= cartRepository.findByUser(user);
      List <CartDtoSingle> cartDtoSingles = new  ArrayList<CartDtoSingle>();
      for (Cart cart : carts) {
        cartDtoSingles.add(CartDtoSingle.toDto(cart));
        System.out.println("베베 ############################# cartDtoSingle    -- " + cart.getCartItemId() + "  -- " + cart.getProduct().getId() + "  ----- " + cart.getProduct().getName() + "  ----- " + cart.getQuantity());
      }

      CartDtoMulti cartDtoMulti = CartDtoMulti.toDtoMulti(carts);
      return cartDtoSingles;
    }

    @Override
    @Transactional
    public int cartDeleteCartItemId(String cartItemId) throws Exception {
        try {
            cartRepository.deleteByCartItemId(cartItemId);
            return 1; // 성공
        } catch (Exception e) {
            e.printStackTrace();
            return 0; // 실패
        }
    }
    @Override
    @Transactional
    public int cartDeleteUser(User user) throws Exception {
        try {
            cartRepository.deleteByUser(user);
            return 1; // 성공
        } catch (Exception e) {
            e.printStackTrace();
            return 0; // 실패
        }
    }
}
