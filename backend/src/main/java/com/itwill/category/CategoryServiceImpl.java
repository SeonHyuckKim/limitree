package com.itwill.category;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itwill.category.dto.CategoryDto;
import com.itwill.category.entity.Category;
import com.itwill.category.repository.CategoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    public CategoryDto create(CategoryDto categoryDto) {
        Category saved = categoryRepository.save(Category.toEntity(categoryDto));
        return toDto(saved);
    }

    @Override
    public CategoryDto update(CategoryDto categoryDto) {
        Long cgNo = categoryDto.getCgNo();
        Category category = categoryRepository.findById(cgNo)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 카테고리: " + cgNo));

        category.setCgName(categoryDto.getCgName()); 
        return toDto(category);
    }

    @Override
    public void delete(Long cgNo) {
        if (!categoryRepository.existsById(cgNo)) {
            throw new IllegalArgumentException("존재하지 않는 카테고리: " + cgNo);
        }
        categoryRepository.deleteById(cgNo);
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryDto findById(Long cgNo) {
        Category category = categoryRepository.findById(cgNo)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 카테고리: " + cgNo));
        return toDto(category);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryDto> findAll() {
        return categoryRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    private CategoryDto toDto(Category category) {
        return CategoryDto.builder()
                .cgNo(category.getCgNo())
                .cgName(category.getCgName())
                .build();
    }
}
