package com.itwill.user.entity;

import com.itwill.user.dto.CartDto;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@AllArgsConstructor
@Builder
@ToString

@Entity(name="cart")
public class Cart {

    @Id
	@SequenceGenerator(name = "cart_seq",
					  initialValue = 1,
					  allocationSize = 1)
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "cart_seq")
    private Long cart_no;
    private Integer cart_qty;


	@ManyToOne
	private User user;   

	public static Cart toEntity(CartDto cartDto) {
		return Cart.builder()
                .cart_no(cartDto.getCart_no())
                .cart_qty(cartDto.getCart_qty())
                .user(cartDto.getUser())
                .build();
    }
}
