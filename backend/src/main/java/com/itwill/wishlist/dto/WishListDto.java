package com.itwill.wishlist.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WishListDto {

    /* 프론트에서 오는 상품 ID */
    private Long id;

    private String name;
    private int price;
    private int discount;
    private int stock;

    private String userId;
    /* 이미지 배열 */
    private List<String> image;

    /* 아직 구조 미정 → 그대로 받기 */
    private List<Object> variation;

    private String affiliateLink;
}
