package com.itwill.category;

import java.util.List;
import com.itwill.category.dto.CategoryDto;

public interface CategoryService {
    CategoryDto create(CategoryDto categoryDto);
    CategoryDto update(CategoryDto categoryDto);
    void delete(Long cgNo);
    CategoryDto findById(Long cgNo);
    List<CategoryDto> findAll();
}
