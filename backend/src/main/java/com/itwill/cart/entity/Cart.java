package com.itwill.cart.entity;

import java.util.ArrayList;
import java.util.Arrays;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.dto.CartDtoSingle;

import com.itwill.product.entity.Product;
import com.itwill.user.dto.UserDto;
import com.itwill.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@AllArgsConstructor
@Builder
@NoArgsConstructor
@ToString(exclude = "user")
@Table(name = "cart")
@Entity(name="cart")
public class Cart {

    @Id
    /*
	@SequenceGenerator(name = "cart_seq",
					  initialValue = 1,
					  allocationSize = 1)
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "cart_seq")
    // cart ID - PK
    private Long cartItemId;
     */
    @Column(name = "cart_item_id")
    private String cartItemId;
    // product Id - FK
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "productid")
    @JsonIgnore 
    private Product product;    

    // user ID - FK
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userid")
    @JsonIgnore 
    private User user; 
    // quantity
    private Integer quantity;


/*
    "cartItemId": "14c113e7-3742-42b5-8168-2b5411c7aa2d",
    "id": "1",
    "quantity": 3,
*/

/*
    public static Cart toEntitySingleList(CartDtoSingleList cartDtoSingleList) {
        return Cart.builder()
                .cartItemId(cartDtoSingleList.getCartItemId())
                .product(Product.builder()
                     .id(cartDtoSingleList.getProductDto().getId())
                     .sku(cartDtoSingleList.getProductDto().getSku())
                     .name(cartDtoSingleList.getProductDto().getName())
                     .price(cartDtoSingleList.getProductDto().getPrice())
                     .discount(cartDtoSingleList.getProductDto().getDiscount())
                     .offerEnd(cartDtoSingleList.getProductDto().getOfferEnd())
                     .isNew(cartDtoSingleList.getProductDto().getIsNew())
                     .rating(cartDtoSingleList.getProductDto().getRating())
                     .saleCount(cartDtoSingleList.getProductDto().getSaleCount())
                     .category(cartDtoSingleList.getProductDto().getCategory() != null ? String.join(",", cartDtoSingleList.getProductDto().getCategory()) : null)
                     .tag(cartDtoSingleList.getProductDto().getTag() != null ? String.join(",", cartDtoSingleList.getProductDto().getTag()) : null)
                     .stock(cartDtoSingleList.getProductDto().getStock())
                     .image(cartDtoSingleList.getProductDto().getImage() != null ? String.join(",", cartDtoSingleList.getProductDto().getImage()) : null)
                     .shortDescription(cartDtoSingleList.getProductDto().getShortDescription())
                     .fullDescription(cartDtoSingleList.getProductDto().getFullDescription())
                     .build()
            )
                .user(User.builder().userId(cartDtoSingleList.getUserId()).build())
                .quantity(cartDtoSingleList.getQuantity())
                .build();
    } 
    
 */
    public static Cart toEntitySingle(CartDtoSingle cartDtoSingle) {
        return Cart.builder()
                .cartItemId(cartDtoSingle.getCartItemId())
                .product(Product.builder()
                     .id(cartDtoSingle.getId())
                     .build())
                .user(User.builder().userId(cartDtoSingle.getUserId()).build())
                .quantity(cartDtoSingle.getQuantity())
                .build();
    }      
}
