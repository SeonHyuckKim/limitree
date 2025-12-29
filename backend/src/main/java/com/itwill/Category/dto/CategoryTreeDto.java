package com.itwill.category.dto;

import com.itwill.category.entity.Category;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class CategoryTreeDto {

    private Long categoryId;
    private String name;
    private List<ChildCategoryDto> children;

    public static CategoryTreeDto from(Category parent, List<Category> children) {
        return new CategoryTreeDto(
                parent.getCategoryId(),
                parent.getName(),
                children.stream()
                        .map(c -> new ChildCategoryDto(
                                c.getCategoryId(),
                                c.getName()
                        ))
                        .toList()
        );
    }
}
