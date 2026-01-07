package com.itwill.product.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itwill.product.dto.ProductDto;
import com.itwill.product.dto.Size;
import com.itwill.product.dto.Variation;
import com.itwill.product.entity.Product;
import com.itwill.product.entity.ProductVariation;
import com.itwill.product.entity.ProductVariationSize;
import com.itwill.product.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    /*
        상품 등록
    */
   @Transactional
public ProductDto createProduct(ProductDto productDto) {
    /********************검증 로직 **************************/
    productValidation(productDto);
    /*********************************************************/

    // 1) Product 엔티티 생성 + 저장
    Product product = productDto.toEntity();
    Product savedProduct = productRepository.save(product);

    // 2) variation이 있으면 ProductVariation + Size까지 생성해서 연결
    if (productDto.getVariation() != null && !productDto.getVariation().isEmpty()) {

        List<ProductVariation> variationEntities = new ArrayList<>();

        for (Variation vDto : productDto.getVariation()) {
            // (1) Variation 엔티티 생성
            ProductVariation pv = vDto.toEntity();
            pv.setProduct(savedProduct); // ★ FK 연결

            // (2) Size 엔티티 생성 + pv에 연결
            List<ProductVariationSize> sizeEntities = new ArrayList<>();
            if (vDto.getSize() != null && !vDto.getSize().isEmpty()) {
                for (Size sDto : vDto.getSize()) {
                    ProductVariationSize pvs = ProductVariationSize.builder()
                            .productVariation(pv)  // ★ FK 연결
                            .name(sDto.getName())
                            .stock(sDto.getStock())
                            .build();
                    sizeEntities.add(pvs);
                }
            }

            pv.setProductVariationSizes(sizeEntities); // ★ pv에 size 주입
            variationEntities.add(pv);
        }

        savedProduct.setProductVariations(variationEntities); // ★ product에 variation 주입
    }

    /**
     * ✅ 중요:
     * cascade가 제대로 걸려 있으면 이 save로 variation/size까지 같이 저장됨.
     * cascade가 없다면 아래에서 variationRepository.saveAll(...) 등 필요.
     */
    Product finalSaved = productRepository.save(savedProduct);

    return finalSaved.toDto();
}
   
   /*
       전체 상품 목록 조회
   */
  @Transactional(readOnly = true)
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
 @Transactional(readOnly = true)
 public ProductDto getProductById(Long id){
    Product product = productRepository.findById(id).orElseThrow(()->new RuntimeException(id+"번호의 해당 상품을 찾을수 없습니다."));
    return product.toDto();
 }

 /*
    상품 수정( @Transactional 있어서 dirty checking 으로 자동 save 함. )
 */
@Transactional
public ProductDto updateProduct(Long id, ProductDto productDto){  
    Product product = productRepository.findById(id).orElseThrow(()->new RuntimeException(id+"번호의 해당 상품을 찾을수 없습니다."));
    product.update(productDto);
    productRepository.flush(); // DB에 바로 반영(flush)
    return product.toDto(); 
}

 /*
    상품 삭제(물리적 삭제)
 */   
@Transactional
public void deleteById(Long id){
    Product product = productRepository.findById(id).orElseThrow(()->new RuntimeException("삭제할 상품의 해당 id가 존재하지 않습니다."));
    productRepository.delete(product);
}
/************************논리적 삭제도 한번 고민해보기 *********************/

/*
    상품 전체삭제
*/
@Transactional
public long deleteAll(){
    long count = productRepository.count(); // 상품 총 개수
    productRepository.deleteAll();
    return count;
}


/*
    유효성 체크 메서드
*/
public void productValidation(ProductDto productDto){

    if (productDto.getName() == null || productDto.getName().trim().isEmpty()) {
        throw new IllegalArgumentException("상품명은 필수입니다.");
    }
    if (productDto.getPrice() == null) {
        throw new IllegalArgumentException("가격 입력은 필수입니다.");
    }
    if (productDto.getSku() != null && productRepository.existsBySku(productDto.getSku())) {
        throw new IllegalArgumentException("이미 존재하는 SKU 입니다: "+productDto.getSku());
    }
    if (productDto.getPrice().compareTo(BigDecimal.ZERO) < 0) {
    throw new IllegalArgumentException("가격은 0원 이상이어야 합니다.");
    }
    if (productDto.getDiscount() != null) {
    if (productDto.getDiscount() < 0 || productDto.getDiscount() > 100) {
        throw new IllegalArgumentException("할인율은 0~100 사이여야 합니다.");
    }
        }
    
    }
}


