package com.itwill.Category.dto;

import com.itwill.Category.entity.Category;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDto {
    private Long cgNo;
    private String cgName;

    public static CategoryDto tDto(Category categoryEntity) {
        
        return CategoryDto.builder()
                        .cgNo(categoryEntity.getCgNo())
                        .cgName(categoryEntity.getCgName())
                        .build();
    }

    
}
