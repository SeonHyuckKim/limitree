package com.itwill.wishlist.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

import com.itwill.user.entity.User;

@Entity
@Table(name = "wishlist")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WishList {

    /* 위시리스트 PK */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long wishlistId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /* 상품 ID (프론트 JSON의 id) */
    @Column(nullable = false)
    private Long productId;

    /* 상품명 */
    @Column(nullable = false)
    private String name;

    /* 가격 */
    private int price;

    /* 할인율 */
    private int discount;

    /* 재고 */
    private int stock;

    /* 이미지 리스트
       - @ElementCollection: 별도 테이블로 문자열 목록 관리 */
    @ElementCollection
    @CollectionTable(
        name = "wishlist_image",
        joinColumns = @JoinColumn(name = "wishlist_id")
    )
    @Column(name = "image_url")
    private List<String> image;

    /* variation은 현재 비어 있으므로 String JSON 형태로 저장 */
    @Column(columnDefinition = "TEXT")
    private String variation;

    /* 제휴 링크 */
    private String affiliateLink;
}
