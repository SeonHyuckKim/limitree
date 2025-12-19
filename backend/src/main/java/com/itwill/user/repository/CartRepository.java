package com.itwill.user.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.itwill.user.entity.Cart;
import com.itwill.user.entity.User;

public interface CartRepository extends  JpaRepository<Cart,Long> {
    //List<Cart> findByUserId(User user);
}
