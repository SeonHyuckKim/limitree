package com.itwill.user.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.itwill.user.entity.Cart;

public interface CartRepository extends  JpaRepository<Cart,Long> {

}
