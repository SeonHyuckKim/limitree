package com.itwill.cart.dto;

import java.util.HashMap;
import java.util.Map;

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
public class CartDtoSingle {
    // cart ID - PK
    //private Long cartItemId;
    private String cartItemId;
    // product Id - FK
    private Long id;
    // user ID - FK
    private String userId;  
    // quantity
    private Integer quantity;  

    @Schema(hidden = true)
    public static CartDtoSingle toDto(Cart cartEntity) {
        return CartDtoSingle.builder()
                .cartItemId(cartEntity.getCartItemId())
                .id((cartEntity.getId()))
                .userId(cartEntity.getUser().getUserId()) // Entity에서 ID만 추출
                .quantity(cartEntity.getQuantity()) 
                .build();
    }
 
}
