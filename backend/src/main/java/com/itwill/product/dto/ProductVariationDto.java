package com.itwill.product.dto;

import java.util.ArrayList;
import java.util.List;

import com.itwill.product.entity.ProductVariation;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class ProductVariationDto {

     private Long id;

    private String color;
    private String image;

    private List<ProductVariationSizeDto> productVariationSizes = new ArrayList<>();



    public ProductVariation toEntity() {
        return  ProductVariation.builder()
                       .id(id)
                       .color(color)
                       .image(image)
                       .build();
}
}
