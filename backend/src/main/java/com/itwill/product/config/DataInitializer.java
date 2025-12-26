package com.itwill.product.config;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import com.itwill.product.entity.Product;
import com.itwill.product.repository.ProductRepository;

@Component
public class DataInitializer implements ApplicationRunner {
        @Autowired
        private ProductRepository productRepository;
    @Override
    public void run(ApplicationArguments args) throws Exception {




        Product product= Product.builder()
                               .pName("원목 책상")
                               .pPrice(120000)
                               .pSize("120x60x75")
                               .pImage("desk.jpg")
                               .pDesc("튼튼한 원목 소재의 심플한 책상입니다")
                               .pCnt(10)
                               .createdAt(LocalDateTime.now())
                               .updatedAt(LocalDateTime.now())
                               .build();
                                       
        productRepository.save(product);
    }

}
