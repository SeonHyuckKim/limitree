package com.itwill.user.entity;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.entity.Cart;
import com.itwill.compare.entity.Compare;
import com.itwill.user.dto.UserDto;
import com.itwill.wishlist.entity.Wishlist;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
@NoArgsConstructor
@Entity(name = "userinfo")
@Table(name = "userinfo")
public class User {

	@Id
	@Column(name = "userid")
	private String userId;
	private String password;
	private String name;
	@Column(unique = true)
	private String email;

	//추가 
	private String role; // ADMIN , USER

	// Compare와 조인 
	@OneToMany(mappedBy = "user")
	@JsonIgnore
	private List<Compare> compare = new ArrayList<>();

	// 카트와 조인
    @OneToMany(mappedBy = "user")
    private List<Cart> carts = new ArrayList<>();
	
	// 카트와 조인
    @OneToMany(mappedBy = "user")
    private List<Wishlist> wishlists = new ArrayList<>();

	public static User toEntity(UserDto userDto) {
		return User.builder()
				.userId(userDto.getUserId())
				.password(userDto.getPassword())
				.name(userDto.getName())
				.email(userDto.getEmail())
				.role(userDto.getRole())
				.build();
	}

	/*
	 * 패쓰워드 일치여부 검사
	 */
	public boolean isMatchPassword(String password) {
		boolean isMatch = false;
		if (this.password.equals(password)) {
			isMatch = true;
		}
		return isMatch;
	}

}
