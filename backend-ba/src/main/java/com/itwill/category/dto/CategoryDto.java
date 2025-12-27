package com.itwill.category.dto;

import com.itwill.category.entity.Category;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class CategoryDto {
    private Long cgNo;
    private String cgName;

    public static CategoryDto toDto(Category categoryEntity) {
        return CategoryDto.builder()
                    .cgNo(categoryEntity.getCgNo())
                    .cgName(categoryEntity.getCgName())
                    .build();
    }

}
