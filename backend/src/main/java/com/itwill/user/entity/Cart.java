package com.itwill.user.entity;

import com.itwill.user.dto.CartDto;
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
@ToString
@NoArgsConstructor
@Entity(name="cart")
public class Cart {

    @Id
	@SequenceGenerator(name = "cart_seq",
					  initialValue = 1,
					  allocationSize = 1)
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "cart_seq")
    private Long cartNo;
    private Integer cartQty;


	@ManyToOne
    @JoinColumn(name = "userId")
	private User user;   

	public static Cart toEntity(CartDto cartDto) {
		return Cart.builder()
                .cartNo(cartDto.getCartNo())
                .cartQty(cartDto.getCartQty())
                //.user(cartDto.getUser())
                .build();
    }
}
