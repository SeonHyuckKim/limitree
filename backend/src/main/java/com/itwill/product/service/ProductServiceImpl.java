package com.itwill.product.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.itwill.product.dto.ProductDto;
import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor 
public class ProductServiceImpl implements ProductService{

    private final ProductRepository productRepository;



    /*
        상품 등록
    */
   public ProductDto createProduct(ProductDto productDto){
        Product product = Product.toEntity(productDto);
        productRepository.save(product);
        return ProductDto.toDto(product);
        
    }

    /*
        상품 목록 전체 조회
    */
    @Override
    public List<ProductDto> productList(){
        List<ProductDto> productList = new ArrayList<>();
        List<Product> productEntityList = productRepository.findAll();
        for (Product product : productEntityList) {
           ProductDto productDto = ProductDto.toDto(product);
           productList.add(productDto);           
        }
        return productList;
    }


    /*
        상품 번호로 조회
    */

    @Override
    public ProductDto productDetail(Long pNo){
        Product selectedProductEntity = productRepository.findById(pNo).get();
        return  ProductDto.toDto(selectedProductEntity);

    }

    /*
        상품 번호로 삭제
    */
   public void deleteProductByNo(Long pNo){
    if (!productRepository.existsById(pNo)) {
        throw new IllegalArgumentException("상품번호: "+pNo+"를 찾을수 없습니다.");
    }
    productRepository.deleteById(pNo);
   }




}
