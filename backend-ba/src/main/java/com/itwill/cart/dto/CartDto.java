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
public class CartDto {
    private Long cNo;
    private Integer cQty;
    
    private String userId;
    private Long pNo;
    

    @Schema(hidden = true)
    public static CartDto toDto(Cart cartEntity) {
        return CartDto.builder()
                .cNo(cartEntity.getCNo())
                .cQty(cartEntity.getCQty())
                .pNo(cartEntity.getProduct().getPNo())
                .userId(cartEntity.getUser().getUserId()) // Entity에서 ID만 추출
                .build();
    }
  

    @JsonIgnore
    public Map<String, Object> getClaims() {
        Map<String, Object> dataMap = new HashMap<>();
        dataMap.put("cNo", cNo);
        dataMap.put("cQty", cQty);
        dataMap.put("userId", userId);
        dataMap.put("pNo", pNo);
        return dataMap;
    }
 
}
