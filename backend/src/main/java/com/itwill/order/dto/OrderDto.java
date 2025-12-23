package com.itwill.order.dto;
 
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.itwill.order.entity.Order;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "주문 정보 DTO")
public class OrderDto {

    @Schema(description = "주문 번호", example = "5001")
    private Long orderNo;

    @Schema(description = "주문 설명", example = "2025-01-01 주문")
    private String orderDesc;

    @Schema(
        description = "주문 일시",
        example = "2025-01-01T14:30:00"
    )
    private LocalDateTime orderDate;

    @Schema(description = "총 주문 금액", example = "700000")
    private Long orderPrice;

    private String userId;
    private String address;
    private String addressDtail;

    @Builder.Default
    @Schema(description = "주문 상품 목록")
    private List<OrderItemDto> orderItems = new ArrayList<>();


     public static OrderDto toDto(Order orderEntity){
		return OrderDto.builder()
		.orderNo(orderEntity.getOrderNo())
		.orderDesc(orderEntity.getOrderDesc())
		.orderDate(orderEntity.getOrderDate())
		.orderPrice(orderEntity.getOrderPrice())
        .orderItems(orderEntity.getOrderItems().stream()
            .map(OrderItemDto::toDto)
            .toList())
		.build();
	}  

}