package com.itwill.order.entity;


import com.itwill.order.dto.OrderItemDto;
import com.itwill.product.entity.Product;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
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

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"order", "product"})
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "oi_no")
    private Long orderItemNo;

    @Column(name = "oi_qty")
    private Long orderQty;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "o_no")
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "p_no")
    private Product product;

    public static OrderItem toEntity(OrderItemDto orderItemDto, Order order, Product product) {
        return OrderItem.builder()
            .orderItemNo(orderItemDto.getOrderItemNo())
            .orderQty(orderItemDto.getOrderQty())
            .order(order)
            .product(product)
            .build();
    }
}