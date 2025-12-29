package com.itwill.Category.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.itwill.Category.CategoryService;
import com.itwill.Category.dto.CategoryDto;

@RestController
public class CategoryRestController {
    @Autowired
    private CategoryService categoryService;

    /******************카테고리 등록************************/
    @PostMapping
    public ResponseEntity<Long> create(@RequestBody CategoryDto CategoryDto) throws Exception {
        Long cgNo = categoryService.categoryWrite(CategoryDto);

        return ResponseEntity.ok(cgNo);
    }

    
}
