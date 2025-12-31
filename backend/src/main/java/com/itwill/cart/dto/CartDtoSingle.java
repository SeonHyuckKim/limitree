package com.itwill.cart.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.entity.Cart;
import com.itwill.product.dto.ProductDto;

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

    // user ID - FK
    private String userId;  
    // quantity
    private Integer quantity;  

    //START product 컬럼들  - FK
    /*
    private Long id;
    private String sku; // 상품 고유 식별 코드 (ex> 'asdf123')
    private String name;
    private BigDecimal price; // default 값 = 0원 
    private Integer discount;
    private String offerEnd;
    private Boolean isNew;
    private Integer rating;
    private Integer saleCount;
    private String category; // dto 에서 List<String> 으로 변환.
    private String tag; // dto 에서 List<String> 으로 변환.
    private Integer stock;
    private String image; // dto 에서 List<String> 으로 변환.
    private String shortDescription;
    private String fullDescription;
     */
    private Long id;
    private ProductDto product;
    //END product 컬럼들

    @Schema(hidden = true)
   public static CartDtoSingle toDto(Cart cartEntity) {
    return CartDtoSingle.builder()
            .cartItemId(cartEntity.getCartItemId())
            .id(cartEntity.getProduct().getId())
            .product(cartEntity.getProduct().toDto())
            .userId(cartEntity.getUser().getUserId())
            .quantity(cartEntity.getQuantity())
            .build();
}
/*
    @Schema(hidden = true)
    public static CartDtoSingle toDtoList(Cart cartEntity) {
        return CartDtoSingle.builder()
                .cartItemId(cartEntity.getCartItemId())
                .id(cartEntity.getProduct().getId())
                .product(cartEntity.getProduct() != null ? cartEntity.getProduct().toDto() : null)
                .userId(cartEntity.getUser().getUserId()) // Entity에서 ID만 추출
                .quantity(cartEntity.getQuantity()) 
                .build();
    }
*/
}
