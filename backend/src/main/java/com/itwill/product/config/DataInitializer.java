package com.itwill.product.config;

import java.math.BigDecimal;
import java.util.Arrays;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import com.itwill.product.entity.Product;
import com.itwill.product.entity.ProductVariation;
import com.itwill.product.entity.ProductVariationSize;
import com.itwill.product.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner{

    private final ProductRepository productRepository;

    @Override
    public void run(ApplicationArguments args) throws Exception {

        // Product 1: 클래식 화이트 티셔츠
        Product product1 = Product.builder()
                .sku("TSH-WH-001")
                .name("클래식 화이트 티셔츠")
                .price(new BigDecimal("29000"))
                .discount(10)
                .offerEnd("2025-12-31")
                .isNew(true)
                .rating(5)
                .saleCount(150)
                .category("의류,상의,티셔츠")
                .tag("베스트셀러,신상품,기본템")
                .stock(500)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("편안한 착용감의 베이직 화이트 티셔츠")
                .fullDescription("100% 면 소재로 제작된 프리미엄 화이트 티셔츠입니다. 일상복으로 활용하기 좋으며 모든 스타일에 잘 어울립니다.")
                .build();

        ProductVariation pv1_1 = ProductVariation.builder()
                .product(product1)
                .color("white") 
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs1_1 = ProductVariationSize.builder()
                .productVariation(pv1_1)
                .name("S")
                .stock(100)
                .build();

        ProductVariationSize pvs1_2 = ProductVariationSize.builder()
                .productVariation(pv1_1)
                .name("M")
                .stock(150)
                .build();

        ProductVariationSize pvs1_3 = ProductVariationSize.builder()
                .productVariation(pv1_1)
                .name("L")
                .stock(150)
                .build();

        ProductVariationSize pvs1_4 = ProductVariationSize.builder()
                .productVariation(pv1_1)
                .name("XL")
                .stock(100)
                .build();

        pv1_1.setProductVariationSizes(Arrays.asList(pvs1_1, pvs1_2, pvs1_3, pvs1_4));
        product1.setProductVariations(Arrays.asList(pv1_1));

        // Product 2: 블랙 청바지
        Product product2 = Product.builder()
                .sku("JNS-BK-002")
                .name("슬림핏 블랙 청바지")
                .price(new BigDecimal("59000"))
                .discount(15)
                .offerEnd("2025-12-31")
                .isNew(false)
                .rating(4)
                .saleCount(320)
                .category("의류,하의,청바지")
                .tag("베스트셀러,데일리")
                .stock(400)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("슬림한 핏의 블랙 데님 청바지")
                .fullDescription("스판 혼방 소재로 편안한 착용감과 슬림한 실루엣을 동시에 구현한 블랙 청바지입니다.")
                .build();

        ProductVariation pv2_1 = ProductVariation.builder()
                .product(product2)
                .color("black")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs2_1 = ProductVariationSize.builder()
                .productVariation(pv2_1)
                .name("S")
                .stock(80)
                .build();

        ProductVariationSize pvs2_2 = ProductVariationSize.builder()
                .productVariation(pv2_1)
                .name("M")
                .stock(120)
                .build();

        ProductVariationSize pvs2_3 = ProductVariationSize.builder()
                .productVariation(pv2_1)
                .name("L")
                .stock(120)
                .build();

        ProductVariationSize pvs2_4 = ProductVariationSize.builder()
                .productVariation(pv2_1)
                .name("XL")
                .stock(80)
                .build();

        pv2_1.setProductVariationSizes(Arrays.asList(pvs2_1, pvs2_2, pvs2_3, pvs2_4));
        product2.setProductVariations(Arrays.asList(pv2_1));

        // Product 3: 니트 스웨터
        Product product3 = Product.builder()
                .sku("SWT-GR-003")
                .name("울 블렌드 니트 스웨터")
                .price(new BigDecimal("79000"))
                .discount(20)
                .offerEnd("2025-01-15")
                .isNew(true)
                .rating(5)
                .saleCount(89)
                .category("의류,상의,니트")
                .tag("신상품,겨울,프리미엄")
                .stock(200)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("따뜻한 울 혼방 니트 스웨터")
                .fullDescription("울 60% 혼방으로 제작된 고급스러운 니트 스웨터입니다. 보온성이 뛰어나며 세련된 디자인이 특징입니다.")
                .build();

        ProductVariation pv3_1 = ProductVariation.builder()
                .product(product3)
                .color("gray")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariation pv3_2 = ProductVariation.builder()
                .product(product3)
                .color("blue")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs3_1 = ProductVariationSize.builder()
                .productVariation(pv3_1)
                .name("M")
                .stock(50)
                .build();

        ProductVariationSize pvs3_2 = ProductVariationSize.builder()
                .productVariation(pv3_1)
                .name("L")
                .stock(50)
                .build();

        ProductVariationSize pvs3_3 = ProductVariationSize.builder()
                .productVariation(pv3_2)
                .name("M")
                .stock(50)
                .build();

        ProductVariationSize pvs3_4 = ProductVariationSize.builder()
                .productVariation(pv3_2)
                .name("L")
                .stock(50)
                .build();

        pv3_1.setProductVariationSizes(Arrays.asList(pvs3_1, pvs3_2));
        pv3_2.setProductVariationSizes(Arrays.asList(pvs3_3, pvs3_4));
        product3.setProductVariations(Arrays.asList(pv3_1, pv3_2));

        // Product 4: 후드 집업
        Product product4 = Product.builder()
                .sku("HDZ-BK-004")
                .name("오버핏 후드 집업")
                .price(new BigDecimal("69000"))
                .discount(0)
                .isNew(false)
                .rating(4)
                .saleCount(210)
                .category("의류,상의,후드")
                .tag("베스트셀러,캐주얼")
                .stock(300)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("편안한 오버핏 후드 집업")
                .fullDescription("트렌디한 오버핏 디자인의 후드 집업입니다. 부드러운 안감으로 착용감이 뛰어납니다.")
                .build();

        ProductVariation pv4_1 = ProductVariation.builder()
                .product(product4)
                .color("black")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs4_1 = ProductVariationSize.builder()
                .productVariation(pv4_1)
                .name("M")
                .stock(100)
                .build();

        ProductVariationSize pvs4_2 = ProductVariationSize.builder()
                .productVariation(pv4_1)
                .name("L")
                .stock(100)
                .build();

        ProductVariationSize pvs4_3 = ProductVariationSize.builder()
                .productVariation(pv4_1)
                .name("XL")
                .stock(100)
                .build();

        pv4_1.setProductVariationSizes(Arrays.asList(pvs4_1, pvs4_2, pvs4_3));
        product4.setProductVariations(Arrays.asList(pv4_1));

        // Product 5: 체크 셔츠
        Product product5 = Product.builder()
                .sku("SHT-CH-005")
                .name("플란넬 체크 셔츠")
                .price(new BigDecimal("45000"))
                .discount(10)
                .offerEnd("2025-12-31")
                .isNew(true)
                .rating(5)
                .saleCount(95)
                .category("의류,상의,셔츠")
                .tag("신상품,캐주얼,가을")
                .stock(250)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("따뜻한 플란넬 체크 셔츠")
                .fullDescription("부드러운 플란넬 소재의 체크 셔츠입니다. 가을, 겨울 시즌에 레이어드하기 좋습니다.")
                .build();

        ProductVariation pv5_1 = ProductVariation.builder()
                .product(product5)
                .color("red")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariation pv5_2 = ProductVariation.builder()
                .product(product5)
                .color("blue")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs5_1 = ProductVariationSize.builder()
                .productVariation(pv5_1)
                .name("M")
                .stock(60)
                .build();

        ProductVariationSize pvs5_2 = ProductVariationSize.builder()
                .productVariation(pv5_1)
                .name("L")
                .stock(65)
                .build();

        ProductVariationSize pvs5_3 = ProductVariationSize.builder()
                .productVariation(pv5_2)
                .name("M")
                .stock(60)
                .build();

        ProductVariationSize pvs5_4 = ProductVariationSize.builder()
                .productVariation(pv5_2)
                .name("L")
                .stock(65)
                .build();

        pv5_1.setProductVariationSizes(Arrays.asList(pvs5_1, pvs5_2));
        pv5_2.setProductVariationSizes(Arrays.asList(pvs5_3, pvs5_4));
        product5.setProductVariations(Arrays.asList(pv5_1, pv5_2));

        // Product 6: 코튼 반팔티
        Product product6 = Product.builder()
                .sku("TSH-NV-006")
                .name("프리미엄 코튼 반팔티")
                .price(new BigDecimal("25000"))
                .discount(5)
                .offerEnd("2025-12-31")
                .isNew(false)
                .rating(5)
                .saleCount(450)
                .category("의류,상의,티셔츠")
                .tag("베스트셀러,기본템,여름")
                .stock(600)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("부드러운 프리미엄 코튼 티셔츠")
                .fullDescription("고급 코튼 원단을 사용한 베이직 반팔 티셔츠입니다. 흡습성과 통기성이 우수합니다.")
                .build();

        ProductVariation pv6_1 = ProductVariation.builder()
                .product(product6)
                .color("blue")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariation pv6_2 = ProductVariation.builder()
                .product(product6)
                .color("black")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs6_1 = ProductVariationSize.builder()
                .productVariation(pv6_1)
                .name("S")
                .stock(100)
                .build();

        ProductVariationSize pvs6_2 = ProductVariationSize.builder()
                .productVariation(pv6_1)
                .name("M")
                .stock(150)
                .build();

        ProductVariationSize pvs6_3 = ProductVariationSize.builder()
                .productVariation(pv6_1)
                .name("L")
                .stock(150)
                .build();

        ProductVariationSize pvs6_4 = ProductVariationSize.builder()
                .productVariation(pv6_2)
                .name("S")
                .stock(100)
                .build();

        ProductVariationSize pvs6_5 = ProductVariationSize.builder()
                .productVariation(pv6_2)
                .name("M")
                .stock(100)
                .build();

        pv6_1.setProductVariationSizes(Arrays.asList(pvs6_1, pvs6_2, pvs6_3));
        pv6_2.setProductVariationSizes(Arrays.asList(pvs6_4, pvs6_5));
        product6.setProductVariations(Arrays.asList(pv6_1, pv6_2));

        // Product 7: 조거 팬츠
        Product product7 = Product.builder()
                .sku("PTS-GR-007")
                .name("테리 조거 팬츠")
                .price(new BigDecimal("49000"))
                .discount(15)
                .offerEnd("2025-01-31")
                .isNew(true)
                .rating(4)
                .saleCount(130)
                .category("의류,하의,조거팬츠")
                .tag("신상품,편안함,캐주얼")
                .stock(280)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("편안한 테리 조거 팬츠")
                .fullDescription("부드러운 테리 원단의 조거 팬츠입니다. 홈웨어 및 운동복으로 활용하기 좋습니다.")
                .build();

        ProductVariation pv7_1 = ProductVariation.builder()
                .product(product7)
                .color("gray")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs7_1 = ProductVariationSize.builder()
                .productVariation(pv7_1)
                .name("M")
                .stock(90)
                .build();

        ProductVariationSize pvs7_2 = ProductVariationSize.builder()
                .productVariation(pv7_1)
                .name("L")
                .stock(100)
                .build();

        ProductVariationSize pvs7_3 = ProductVariationSize.builder()
                .productVariation(pv7_1)
                .name("XL")
                .stock(90)
                .build();

        pv7_1.setProductVariationSizes(Arrays.asList(pvs7_1, pvs7_2, pvs7_3));
        product7.setProductVariations(Arrays.asList(pv7_1));

        // Product 8: 카고 팬츠
        Product product8 = Product.builder()
                .sku("PTS-BG-008")
                .name("밀리터리 카고 팬츠")
                .price(new BigDecimal("65000"))
                .discount(10)
                .offerEnd("2025-12-31")
                .isNew(false)
                .rating(5)
                .saleCount(180)
                .category("의류,하의,카고팬츠")
                .tag("베스트셀러,스트릿,유틸리티")
                .stock(320)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("실용적인 밀리터리 카고 팬츠")
                .fullDescription("튼튼한 원단과 다양한 포켓이 특징인 카고 팬츠입니다. 스트릿 스타일에 잘 어울립니다.")
                .build();

        ProductVariation pv8_1 = ProductVariation.builder()
                .product(product8)
                .color("orange")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariation pv8_2 = ProductVariation.builder()
                .product(product8)
                .color("white")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs8_1 = ProductVariationSize.builder()
                .productVariation(pv8_1)
                .name("M")
                .stock(80)
                .build();

        ProductVariationSize pvs8_2 = ProductVariationSize.builder()
                .productVariation(pv8_1)
                .name("L")
                .stock(80)
                .build();

        ProductVariationSize pvs8_3 = ProductVariationSize.builder()
                .productVariation(pv8_2)
                .name("M")
                .stock(80)
                .build();

        ProductVariationSize pvs8_4 = ProductVariationSize.builder()
                .productVariation(pv8_2)
                .name("XL")
                .stock(80)
                .build();

        pv8_1.setProductVariationSizes(Arrays.asList(pvs8_1, pvs8_2));
        pv8_2.setProductVariationSizes(Arrays.asList(pvs8_3, pvs8_4));
        product8.setProductVariations(Arrays.asList(pv8_1, pv8_2));

        // Product 9: 패딩 베스트
        Product product9 = Product.builder()
                .sku("VST-BK-009")
                .name("다운 패딩 베스트")
                .price(new BigDecimal("89000"))
                .discount(25)
                .offerEnd("2025-01-15")
                .isNew(true)
                .rating(5)
                .saleCount(75)
                .category("의류,아우터,패딩")
                .tag("신상품,겨울,레이어드")
                .stock(150)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("가볍고 따뜻한 다운 패딩 베스트")
                .fullDescription("고품질 다운 충전재를 사용한 패딩 베스트입니다. 가볍지만 보온성이 뛰어나 레이어드하기 좋습니다.")
                .build();

        ProductVariation pv9_1 = ProductVariation.builder()
                .product(product9)
                .color("black")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs9_1 = ProductVariationSize.builder()
                .productVariation(pv9_1)
                .name("M")
                .stock(50)
                .build();

        ProductVariationSize pvs9_2 = ProductVariationSize.builder()
                .productVariation(pv9_1)
                .name("L")
                .stock(50)
                .build();

        ProductVariationSize pvs9_3 = ProductVariationSize.builder()
                .productVariation(pv9_1)
                .name("XL")
                .stock(50)
                .build();

        pv9_1.setProductVariationSizes(Arrays.asList(pvs9_1, pvs9_2, pvs9_3));
        product9.setProductVariations(Arrays.asList(pv9_1));

        // Product 10: 트렌치 코트
        Product product10 = Product.builder()
                .sku("COT-BG-010")
                .name("클래식 트렌치 코트")
                .price(new BigDecimal("149000"))
                .discount(20)
                .offerEnd("2025-02-28")
                .isNew(true)
                .rating(5)
                .saleCount(45)
                .category("의류,아우터,코트")
                .tag("신상품,봄,가을,프리미엄")
                .stock(100)
                .image("/assets/img/product/fashion/1.jpg")
                .shortDescription("클래식한 디자인의 트렌치 코트")
                .fullDescription("타임리스한 디자인의 트렌치 코트입니다. 방수 기능이 있어 봄, 가을 시즌에 활용하기 좋습니다.")
                .build();

        ProductVariation pv10_1 = ProductVariation.builder()
                .product(product10)
                .color("yellow")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariation pv10_2 = ProductVariation.builder()
                .product(product10)
                .color("black")
                .image("/assets/img/product/fashion/1.jpg")
                .build();

        ProductVariationSize pvs10_1 = ProductVariationSize.builder()
                .productVariation(pv10_1)
                .name("M")
                .stock(25)
                .build();

        ProductVariationSize pvs10_2 = ProductVariationSize.builder()
                .productVariation(pv10_1)
                .name("L")
                .stock(25)
                .build();

        ProductVariationSize pvs10_3 = ProductVariationSize.builder()
                .productVariation(pv10_2)
                .name("M")
                .stock(25)
                .build();

        ProductVariationSize pvs10_4 = ProductVariationSize.builder()
                .productVariation(pv10_2)
                .name("L")
                .stock(25)
                .build();

        pv10_1.setProductVariationSizes(Arrays.asList(pvs10_1, pvs10_2));
        pv10_2.setProductVariationSizes(Arrays.asList(pvs10_3, pvs10_4));
        product10.setProductVariations(Arrays.asList(pv10_1, pv10_2));


        // Product 11: 레더 벨트 (단품)
        Product product11 = Product.builder()
        .sku("BLT-BK-011")
        .name("프리미엄 레더 벨트")
        .price(new BigDecimal("39000"))
        .discount(0)
        .isNew(false)
        .rating(5)
        .saleCount(280)
        .category("잡화,벨트")
        .tag("베스트셀러,가죽,기본템")
        .stock(200)
        .image("/assets/img/product/fashion/1.jpg")
        .shortDescription("고급 천연 가죽 벨트")
        .fullDescription("100% 천연 가죽으로 제작된 프리미엄 벨트입니다. 클래식한 디자인으로 다양한 스타일에 활용 가능합니다.")
        .build();

        ProductVariation pv11 = ProductVariation.builder()
        .product(product11)
        .color("black")
        .image("/assets/img/product/fashion/1.jpg")
        .build();

ProductVariationSize pvs11 = ProductVariationSize.builder()
        .productVariation(pv11)
        .name("FREE")
        .stock(200)
        .build();

pv11.setProductVariationSizes(Arrays.asList(pvs11));
product11.setProductVariations(Arrays.asList(pv11));

        // DB에 저장 (CascadeType.ALL로 설정되어 있어 연관된 엔티티들도 함께 저장됨)
        productRepository.save(product1);
        productRepository.save(product2);
        productRepository.save(product3);
        productRepository.save(product4);
        productRepository.save(product5);
        productRepository.save(product6);
        productRepository.save(product7);
        productRepository.save(product8);
        productRepository.save(product9);
        productRepository.save(product10);
        productRepository.save(product11);

        System.out.println("========== 11개의 샘플 상품 데이터가 저장되었습니다 ==========");
    }
}