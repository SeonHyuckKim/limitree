package com.itwill.category.repository;

import java.util.List;
import com.itwill.category.entity.Category;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends  JpaRepository<Category,Long> {

}
