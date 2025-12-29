package com.itwill.category.service;

import com.itwill.category.dto.CategoryTreeDto;
import com.itwill.category.entity.Category;
import com.limitree.category.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<CategoryTreeDto> getCategoryTree() {

        // 1단 카테고리
        List<Category> parents =
                categoryRepository.findByParentIsNullAndUseYnOrderBySortOrder("Y");

        // 1단 → 2단 매핑
        return parents.stream()
                .map(parent -> {
                    List<Category> children =
                            categoryRepository.findByParentCategoryIdAndUseYnOrderBySortOrder(
                                    parent.getCategoryId(), "Y");

                    return CategoryTreeDto.from(parent, children);
                })
                .toList();
    }
}
