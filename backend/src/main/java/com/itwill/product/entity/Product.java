package com.itwill.product.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.cart.entity.Cart;
import com.itwill.product.dto.ProductDto;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@AllArgsConstructor
@Builder
@NoArgsConstructor
@ToString(exclude = "reviews")
@Entity
public class Product {

	/*
		아직 다른 테이블과 관계 매핑 안된 순수 Product Entity 입니다. 
	*/

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "p_no")
    private Long pNo;
	@Column(name = "p_name",nullable = false)
	private String pName;
	@Column(name = "p_price",nullable = false)
	private Integer pPrice;
	@Column(name = "p_size")
	private String pSize; // 20 * 30 * 50 처럼 가로 세로 높이 한번에 작성하기위해서 String 사용.
	@Column(name = "p_image")
	private String pImage;
	@Column(name = "p_desc",length = 3000) 
	private String pDesc;
	@Column(name = "p_cnt",nullable = false)
	@Builder.Default // builder 사용시 p_cnt 정의하지 않는경우 0으로 초기화 위해서 넣음. 
	private Integer pCnt=0;
	@CreationTimestamp // 생성될때마다 시간 자동저장.
	@Column(name = "created_at",updatable = false)
	private LocalDateTime createdAt;
	@UpdateTimestamp

	@Column(name = "updated_at")
	private LocalDateTime updatedAt;

	/* @OneToMany(mappedBy = "product",cascade = CascadeType.ALL,orphanRemoval = true) // cascade(상품 삭제시 리뷰도 모두 삭제), orphanRemoval = true(상품에서 리뷰 제거시 db에서도 삭제)
	private List<Review> reviews = new ArrayList<>(); */

	@OneToMany(mappedBy = "product")
    @Builder.Default
	@JsonIgnore
    private List<Cart> cart = new ArrayList<Cart>();


	public static Product toEntity(ProductDto productDto){
		return Product.builder()
					    .pNo(productDto.getPNo())
                        .pName(productDto.getPName())
                        .pPrice(productDto.getPPrice())
                        .pSize(productDto.getPSize())
                        .pImage(productDto.getPImage())
                        .pDesc(productDto.getPDesc())
                        .pCnt(productDto.getPCnt())
                        .createdAt(productDto.getCreatedAt())
                        .updatedAt(productDto.getUpdatedAt())
                        .build();
	}
}
