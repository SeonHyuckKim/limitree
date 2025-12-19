package com.itwill.user.dto;

import java.util.HashMap;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.user.entity.Cart;
import com.itwill.user.entity.User;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Builder.Default;

@AllArgsConstructor
@Data
@Builder
public class CartDto {
    private Long cart_no;
    private Integer cart_qty;
    @Default
    private User user; 

    public static CartDto toDto(Cart cartEntity) {
        return  CartDto.builder()
                .cart_no(cartEntity.getCart_no())
                .cart_qty(cartEntity.getCart_qty())
                .user(cartEntity.getUser())
                .build();
    }

    @JsonIgnore
    public Map<String, Object> getClaims() {
        Map<String, Object> dataMap = new HashMap<>();
        dataMap.put("cart_no", cart_no);
        dataMap.put("cart_qty", cart_qty);
        dataMap.put("user", user);
        return dataMap;
    }    
}
