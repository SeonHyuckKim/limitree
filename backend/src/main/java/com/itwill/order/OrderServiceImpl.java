package com.itwill.order;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itwill.order.dto.OrderDto;
import com.itwill.order.dto.OrderItemDto;
import com.itwill.order.entity.Order;
import com.itwill.order.entity.OrderItem;
import com.itwill.order.repository.OrderItemRepository;
import com.itwill.order.repository.OrderRepository;
import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;

import jakarta.transaction.Transactional;
import lombok.Builder;

/**
 * OrderServiceImpl - 주문 서비스 구현체
 *
 * CartServiceImpl 패턴 따름
 */
@Builder
@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    @Transactional
    public OrderDto createOrder(OrderDto orderDto) throws Exception {

        // 입력 유효성 검증
        if (orderDto == null) {
            throw new IllegalArgumentException("주문 정보가 없습니다.");
        }

        if (orderDto.getOrderItems() == null || orderDto.getOrderItems().isEmpty()) {
            throw new IllegalArgumentException("주문 상품이 없습니다.");
        }

        // Order 엔티티 생성
        Order order = Order.builder()
            .customerName(orderDto.getCustomerName())
            .postalCode(orderDto.getPostalCode())
            .shippingAddress(orderDto.getShippingAddress())
            .phoneNumber(orderDto.getPhoneNumber())
            .orderMemo(orderDto.getOrderMemo())
            .build();

        // OrderItem 추가
        for (OrderItemDto itemDto : orderDto.getOrderItems()) {
            // productId 유효성 검증
            if (itemDto.getProductId() == null || itemDto.getProductId() <= 0) {
                throw new IllegalArgumentException("유효하지 않은 상품 ID입니다: " + itemDto.getProductId());
            }

            Product product = productRepository.findById(itemDto.getProductId())
                .orElseThrow(() -> new IllegalArgumentException(
                    "상품을 찾을 수 없습니다. 상품 ID: " + itemDto.getProductId()));

            OrderItem orderItem = OrderItem.builder()
                .product(product)
                .quantity(itemDto.getQuantity())
                .price(itemDto.getPrice())
                .selectedProductColor(itemDto.getSelectedProductColor())
                .selectedProductSize(itemDto.getSelectedProductSize())
                .build();

            order.addOrderItem(orderItem);  // 양방향 관계 설정
        }

        // 총 금액 계산
        order.calculateTotalAmount();

        // 저장
        Order savedOrder = orderRepository.save(order);

        return OrderDto.toDto(savedOrder);
    }

    @Override
    @Transactional
    public OrderDto getOrderById(Long orderId) throws Exception {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new Exception("Order not found: " + orderId));
        return OrderDto.toDto(order);
    }

    @Override
    @Transactional
    public List<OrderDto> getAllOrders() throws Exception {
        List<OrderDto> orderDtoList = new ArrayList<>();
        List<Order> orders = orderRepository.findAll();

        for (Order order : orders) {
            orderDtoList.add(OrderDto.toDto(order));
        }

        return orderDtoList;
    }

    @Override
    @Transactional
    public OrderDto updateOrderStatus(Long orderId, String orderStatus) throws Exception {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new Exception("Order not found: " + orderId));

        order.setOrderStatus(orderStatus);
        // @Transactional 덕분에 자동 save (dirty checking)

        return OrderDto.toDto(order);
    }

    @Override
    @Transactional
    public int deleteOrder(Long orderId) throws Exception {
        try {
            Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new Exception("Order not found: " + orderId));

            orderRepository.delete(order);
            return 1;  // 성공
        } catch (Exception e) {
            e.printStackTrace();
            return 0;  // 실패
        }
    }
}
