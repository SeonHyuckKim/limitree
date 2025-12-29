package com.itwill.category.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itwill.category.entity.Category;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    // 1단 카테고리
    List<Category> findByParentIsNullAndUseYnOrderBySortOrder(String useYn);

    // 2단 카테고리
    List<Category> findByParentCategoryIdAndUseYnOrderBySortOrder(Long parentId, String useYn);
}
