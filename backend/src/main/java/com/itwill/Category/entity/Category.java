package com.itwill.Category.entity;

import com.itwill.Category.dto.CategoryDto;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="category")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="cgNo")
    private Long cgNo;
    @Column(name="cgName")
    private String cgName;

    public static Category toEntity(CategoryDto categoryDto) {

        return Category.builder()
                    .cgNo(categoryDto.getCgNo())
                    .cgName(categoryDto.getCgName())
                    .build();
    }
}
