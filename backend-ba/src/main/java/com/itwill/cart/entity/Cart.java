package com.itwill.cart.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.dto.CartDto;
import com.itwill.product.dto.ProductDto;
import com.itwill.product.entity.Product;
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
	@SequenceGenerator(name = "cart_seq",
					  initialValue = 1,
					  allocationSize = 1)
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "cart_seq")
    private Long cNo;
    private Integer cQty;


    @ManyToOne
    @JoinColumn(name = "userid")
    @JsonIgnore 
    private User user; 

    @ManyToOne
    @JoinColumn(name = "p_no")
    @JsonIgnore 
    private Product product;

    public static Cart toEntity(CartDto cartDto) {
        return Cart.builder()
                .cNo(cartDto.getCNo())
                .cQty(cartDto.getCQty())
                .user(User.builder().userId(cartDto.getUserId()).build()) 
                .product(Product.builder().pNo(cartDto.getPNo()).build())
                .build();
    }
}
