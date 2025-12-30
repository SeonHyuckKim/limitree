package com.itwill.cart.dto;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.entity.Cart;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class CartDtoMulti {
    // cart ID - PK
    //private Long cartItemId;
    private List<String> cartItemId;
    // product Id - FK
    private List<Long> id;
    // user ID - FK
    private String userId;  
    // quantity
    private List<Integer> quantity;  

@Schema(hidden = true)
public static CartDtoMulti toDtoMulti(List<Cart> cartEntities) {
    List<Long> ids = cartEntities.stream()
        .map(cart -> cart.getProduct().getId())
        .collect(Collectors.toList());

    List<Integer> quantities = cartEntities.stream()
        .map(Cart::getQuantity)
        .collect(Collectors.toList());

    List<String> cartItemIds = cartEntities.stream()
        .map(Cart::getCartItemId)
        .collect(Collectors.toList());

    String userId = cartEntities.isEmpty() ? null : cartEntities.get(0).getUser().getUserId();

    return CartDtoMulti.builder()
        .id(ids)
        .quantity(quantities)
        .cartItemId(cartItemIds)
        .userId(userId)
        .build();
}
}
