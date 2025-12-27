package com.itwill.product.service;

import java.util.List;

import com.itwill.product.dto.ProductDto;

import jakarta.transaction.Transactional;

@Transactional // 모아니면 도 
public interface ProductService {

/*
    전체 상품 조회
 */
public List<ProductDto> productList() throws Exception;

/*
    상품 상세 보기
*/
public ProductDto productDetail(Long pNo) throws Exception;


/*
    상품 등록
 */
    public ProductDto insertProduct(ProductDto productDto) throws Exception;
}
