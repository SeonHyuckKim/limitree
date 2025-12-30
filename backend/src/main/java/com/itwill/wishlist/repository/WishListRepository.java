package com.itwill.wishlist.repository;

import com.itwill.wishlist.entity.WishList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WishListRepository extends JpaRepository<WishList, Long> {

    /* 특정 상품이 이미 위시리스트에 있는지 확인 */
    boolean existsByProductId(Long productId);
}
