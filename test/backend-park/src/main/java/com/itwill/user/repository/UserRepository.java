package com.itwill.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itwill.user.entity.User;

public interface UserRepository extends JpaRepository<User, String> {

}
