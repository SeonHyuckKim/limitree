package com.itwill.order.entity;



import java.util.ArrayList;
import java.util.List;

import com.itwill.cart.entity.Cart;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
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
@Table(name = "orders")
@Entity(name="orders")
public class Order {

    @Id //PK
    @Column(name = "order_id")//DB컬럼이름
    private String orderId;
}
