package com.itwill.cart.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.dto.CartDtoSingle;
import com.itwill.user.dto.UserDto;
import com.itwill.user.entity.User;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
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
    private String cartItemId;
    // product Id - FK
    private Long id;
    // user ID - FK
    @ManyToOne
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


    public static Cart toEntitySingle(CartDtoSingle cartDtoSingle) {
        return Cart.builder()
                .cartItemId(cartDtoSingle.getCartItemId())
                .id(cartDtoSingle.getId())
                .user(User.builder().userId(cartDtoSingle.getUserId()).build())
                .quantity(cartDtoSingle.getQuantity())
                .build();
    }    
}
