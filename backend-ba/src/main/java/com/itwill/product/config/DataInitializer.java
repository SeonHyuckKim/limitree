package com.itwill.product.config;

import java.time.LocalDateTime;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {


        private ProductRepository productRepository;

        @Override
        public void run(ApplicationArguments args) throws Exception {



                Product product1 = Product.builder().pName("사무용 의자").pPrice(85000)
                                .pSize("60x60x110").pImage("office_chair.jpg")
                                .pDesc("장시간 업무에도 편안한 인체공학 사무용 의자입니다.").pCnt(25)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

                Product product2 = Product.builder().pName("5단 책장").pPrice(99000).pSize("80x30x180")
                                .pImage("bookshelf.jpg").pDesc("수납력이 뛰어난 심플한 디자인의 5단 책장입니다.")
                                .pCnt(15).createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now()).build();

                Product product3 = Product.builder().pName("원형 식탁").pPrice(160000)
                                .pSize("100x100x75").pImage("round_table.jpg")
                                .pDesc("가족 식사에 잘 어울리는 모던한 원형 식탁입니다.").pCnt(6)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

                Product product4 = Product.builder().pName("수납 서랍장").pPrice(130000)
                                .pSize("90x45x80").pImage("drawer.jpg")
                                .pDesc("넉넉한 수납공간을 제공하는 실용적인 서랍장입니다.").pCnt(12)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

                Product product5 = Product.builder().pName("게이밍 의자").pPrice(210000)
                                .pSize("70x70x125").pImage("gaming_chair.jpg")
                                .pDesc("장시간 게임에도 피로를 줄여주는 게이밍 의자입니다.").pCnt(8)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

                Product product6 = Product.builder().pName("소파 테이블").pPrice(98000).pSize("90x50x45")
                                .pImage("sofa_table.jpg").pDesc("거실 인테리어에 잘 어울리는 소파 테이블입니다.")
                                .pCnt(14).createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now()).build();

                Product product7 = Product.builder().pName("벽걸이 선반").pPrice(42000).pSize("60x20x25")
                                .pImage("wall_shelf.jpg").pDesc("공간 활용도가 높은 심플한 벽걸이 선반입니다.")
                                .pCnt(30).createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now()).build();

                Product product8 = Product.builder().pName("침대 협탁").pPrice(65000).pSize("45x35x50")
                                .pImage("bedside_table.jpg").pDesc("침대 옆에 두기 좋은 실용적인 협탁입니다.")
                                .pCnt(20).createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now()).build();

                Product product9 = Product.builder().pName("TV 거실장").pPrice(180000)
                                .pSize("180x40x45").pImage("tv_stand.jpg")
                                .pDesc("수납과 디자인을 모두 잡은 거실용 TV 장식장입니다.").pCnt(7)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

                Product product10 = Product.builder().pName("화장대").pPrice(150000)
                                .pSize("100x40x140").pImage("dressing_table.jpg")
                                .pDesc("수납공간이 넉넉한 모던 스타일의 화장대입니다.").pCnt(9)
                                .createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
                                .build();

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
        }

}
