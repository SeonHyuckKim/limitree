package com.itwill.product.dto;

import java.time.LocalDateTime;
import com.itwill.product.entity.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDto {

    private Long pNo;
    private String pName;
    private Integer pPrice;
    private String pSize;
    private String pImage;
    private String pDesc;
    private Integer pCnt;

    // 시간 정보 (조회시에만 사용)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static ProductDto toDto(Product productEntity){
        return ProductDto.builder()
                        .pNo(productEntity.getPNo())
                        .pName(productEntity.getPName())
                        .pPrice(productEntity.getPPrice())
                        .pSize(productEntity.getPSize())
                        .pImage(productEntity.getPImage())
                        .pDesc(productEntity.getPDesc())
                        .pCnt(productEntity.getPCnt())
                        .createdAt(productEntity.getCreatedAt())
                        .updatedAt(productEntity.getUpdatedAt())
                        .build();
    }
}
