package com.itwill.product.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itwill.product.dto.ProductDto;
import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    /*
        상품 등록
    */
   public ProductDto createProduct(ProductDto productDto){
    // 유효성 체크하는 로직 추가해야함. 일단 임의로 상품 등록 만듦.
    Product savedProduct = productDto.toEntity();
    productRepository.save(savedProduct);

    return savedProduct.toDto();
   }
   
   /*
       전체 상품 목록 조회
   */
  public List<ProductDto> getAllProducts(){
    List<ProductDto> productListDto = new ArrayList<>();
    List<Product> productList = productRepository.findAll();
    for (Product product : productList) {
        productListDto.add(product.toDto());
    }
    return productListDto;
  }

  /*
     상품 ID로 조회
  */
 public ProductDto getProductById(Long id){
    Product product = productRepository.findById(id).orElseThrow(()->new RuntimeException(id+"번호인 해당 상품을 찾을수 없습니다."));
    return product.toDto();
 }

 /*
    상품 수정
 */

}
