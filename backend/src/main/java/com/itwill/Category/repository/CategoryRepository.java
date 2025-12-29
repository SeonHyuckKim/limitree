package com.itwill.Category.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itwill.Category.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, String> {

}
