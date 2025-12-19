package com.itwill.user.dto;

import java.util.HashMap;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.user.entity.Cart;
import com.itwill.user.entity.User;
import com.itwill.user.entity.UserRole;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.Builder.Default;


@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class CartDto {
    private Long cartNo;
    private Integer cartQty;
    
    private String userId;
    public static CartDto toDto(Cart cartEntity) {
        return CartDto.builder()
                .cartNo(cartEntity.getCartNo())
                .cartQty(cartEntity.getCartQty())
                .userId(cartEntity.getUser().getUserId())
                .build();
    }

    @JsonIgnore
    public Map<String, Object> getClaims() {
        Map<String, Object> dataMap = new HashMap<>();
        dataMap.put("cartNo", cartNo);
        dataMap.put("cartQty", cartQty);
        dataMap.put("userId", userId);
        return dataMap;
    }
 
}
