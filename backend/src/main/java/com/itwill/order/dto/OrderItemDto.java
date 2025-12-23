package com.itwill.order.dto;

import com.itwill.order.entity.Order;
import com.itwill.order.entity.OrderItem;
import com.itwill.product.entity.Product;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "주문 상품 정보 DTO")
public class OrderItemDto {

    @Schema(description = "주문 상품 번호", example = "1")
    private Long orderItemNo ;

    @Schema(description = "주문 수량", example = "2")
    private Long orderQty;

    @Schema(description = "상품 번호", example = "1001")
    private Long productNo;

    @Schema(description = "상품명", example = "LIMITREE 원목 테이블")
    private String productName;

    @Schema(description = "상품 단가", example = "350000")
    private Long productPrice;

    public static OrderItemDto toDto(OrderItem orderItem) {
        return OrderItemDto.builder()
            .orderItemNo(orderItem.getOrderItemNo())
            .orderQty(orderItem.getOrderQty())
            .productNo(orderItem.getProduct().getPNo())
            .productName(orderItem.getProduct().getPName())
            .productPrice(orderItem.getProduct().getPPrice().longValue())
            .build();
    }

    
}