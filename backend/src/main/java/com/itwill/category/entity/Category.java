package com.itwill.category.entity;

import com.itwill.category.dto.CategoryDto;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@AllArgsConstructor
@Builder
@NoArgsConstructor
@ToString
@Entity(name="category")
public class Category {

    @Id
	@SequenceGenerator(name = "category_seq",
					  initialValue = 1,
					  allocationSize = 1)
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "category_seq")
    private Long cgNo;
    private String cgName;

    public static Category toEntity(CategoryDto categoryDto) {
        return Category.builder()
                    .cgNo(categoryDto.getCgNo())
                    .cgName(categoryDto.getCgName())
                    .build();
    }
}
