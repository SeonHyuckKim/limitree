package com.itwill.order.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;


@Entity
@Table(name = "orders")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString(exclude = {"orderItems"})  // user 제거
public class Order {

     @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
    @SequenceGenerator(name = "order_seq", sequenceName = "ORDER_SEQ", allocationSize = 1)
    @Column(name = "order_id")
    private Long orderId;



    // === Checkout 정보 (User FK 없이) ===
    
    @Column(name = "customer_name", length = 100, nullable = false)
    private String customerName;  // 이름

    @Column(name = "postal_code", length = 20)
    private String postalCode;  // 우편번호

    @Column(name = "shipping_address", length = 500, nullable = false)
    private String shippingAddress;  // 주소

    @Column(name = "phone_number", length = 20, nullable = false)
    private String phoneNumber;  // 전화번호

    @Column(name = "order_memo", length = 500)
    private String orderMemo;  // 주문 메모

    //-------------------------------------------------------------------

    // 주문 날짜
    @Column(name = "order_date", nullable = false)
    private LocalDateTime orderDate;

    // 주문 상태
    @Column(name = "order_status", length = 20, nullable = false)
    private String orderStatus;

    // 총 금액
    @Column(name = "total_amount", precision = 10, scale = 2)
    private BigDecimal totalAmount;

    
    // 자동 초기화
    @PrePersist
    public void prePersist() {
        if (this.orderDate == null) {
            this.orderDate = LocalDateTime.now();
        }
        if (this.orderStatus == null) {
            this.orderStatus = "PENDING";
        }
    }
    /*  // OrderItem과의 관계 (상품 목록)
     @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
     private List<OrderItem> orderItems = new ArrayList<>(); */
        /* 
    // OrderItem 추가
    public void addOrderItem(OrderItem orderItem) {
        this.orderItems.add(orderItem);
        orderItem.setOrder(this);
    }       

    /* // 총 금액 계산
    public void calculateTotalAmount() {
        this.totalAmount = orderItems.stream()
            .map(item -> item.getPrice().multiply(new BigDecimal(item.getQuantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add);
    } */
}



