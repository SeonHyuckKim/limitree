package com.itwill.Category;

import java.util.List;

import com.itwill.Category.dto.CategoryDto;

import jakarta.transaction.Transactional;

@Transactional
public interface CategoryService {
    Long categoryWrite(CategoryDto categoryDto) throws Exception;

    List<CategoryDto> findAll() throws Exception;

    CategoryDto findById(Long cgNo) throws Exception;
}
