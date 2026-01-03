package com.itwill.order.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.itwill.order.dto.OrderDto;
import com.itwill.order.dto.OrderItemDto;
import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;
import com.itwill.user.entity.User;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

/*
 *  사용자관리를 위하여 필요한 도메인클래스(VO,DTO)
 *  USERINFO 테이블의 각컬럼에해당하는 멤버를 가지고있다
 */


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
@Entity(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // 자동 생성 기본 키 생성 전략 (PK)
    @Column(name = "o_no") // 컬럼의 데이터의 이름을 변경 
    private Long orderNo;

    @Column(name = "o_desc")
    private String orderDesc;

    @Column(name = "o_date", updatable = false)
    private LocalDateTime orderDate;

    @Column(name = "o_price")
    private Long orderPrice;

    @Column(name = "address")
    private String address;

    @Column(name = "address_detail")
    private String addressDtail;

    @OneToMany(
        mappedBy = "order",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    private List<OrderItem> orderItems = new ArrayList<>();

    
    @ManyToOne
    @JoinColumn(name = "userid")
    @JsonIgnore 
    private User user;

	public static Order toEntity(OrderDto orderDto){
		return Order.builder()
		.orderNo(orderDto.getOrderNo())
		.orderDesc(orderDto.getOrderDesc())
		.orderDate(orderDto.getOrderDate())
		.orderPrice(orderDto.getOrderPrice())
        .address(orderDto.getAddress())
        .addressDtail(orderDto.getAddressDtail())
        .user(User.builder().userId(orderDto.getUserId()).build())
		.build();
	} 
}
