package com.itwill.category.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.itwill.category.dto.CategoryDto;
import com.itwill.category.CategoryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<CategoryDto>> findAll() {
        return ResponseEntity.ok(categoryService.findAll());
    }

    @GetMapping("/{cgNo}")
    public ResponseEntity<CategoryDto> findById(@PathVariable Long cgNo) {
        return ResponseEntity.ok(categoryService.findById(cgNo));
    }

    @PostMapping
    public ResponseEntity<CategoryDto> create(@RequestBody CategoryDto categoryDto) {
        CategoryDto created = categoryService.create(categoryDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{cgNo}")
    public ResponseEntity<CategoryDto> update(
            @PathVariable Long cgNo,
            @RequestBody CategoryDto categoryDto) {

        categoryDto.setCgNo(cgNo);

        return ResponseEntity.ok(categoryService.update(categoryDto));
    }

    @DeleteMapping("/{cgNo}")
    public ResponseEntity<Void> delete(@PathVariable Long cgNo) {
        categoryService.delete(cgNo);
        return ResponseEntity.noContent().build();
    }
}
