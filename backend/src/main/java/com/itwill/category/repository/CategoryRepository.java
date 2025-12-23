package com.itwill.category.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itwill.category.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
