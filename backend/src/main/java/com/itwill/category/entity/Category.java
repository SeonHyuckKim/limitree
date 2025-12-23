package com.itwill.category.entity;

import com.itwill.category.dto.CategoryDto;
import jakarta.persistence.*;

import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString
@Entity
@Table(name = "category")
public class Category {

    @Id
    @SequenceGenerator(
        name = "category_seq_gen",
        sequenceName = "CATEGORY_SEQ",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "category_seq_gen"
    )
    @Column(name = "cg_no")
    private Long cgNo;

    @Column(name = "cg_name", nullable = false, length = 200)
    private String cgName;

    public static Category toEntity(CategoryDto categoryDto) {
        return Category.builder()
                .cgNo(categoryDto.getCgNo())
                .cgName(categoryDto.getCgName())
                .build();
    }
}
