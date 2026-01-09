package com.itwill.product.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itwill.product.dto.ProductDto;
import com.itwill.product.service.ProductService;
import com.itwill.user.controller.interceptor.AdminCheck;

import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/product")
@CrossOrigin(origins = {"http://localhost:3000",
                        "http://172.21.48.1:3000"
},allowCredentials = "true")
public class AdminProductController {

    private final ProductService productService;


    /*
        ADMIN 상품 리스트 불러오기
    */
   @Operation(summary = "어드민 상품리스트")
   @AdminCheck("ADMIN")
   @GetMapping("/list")
    public ResponseEntity<Map<String,Object>> adminProductList(){
        Map<String, Object> resultMap = new HashMap<>();
		int status ;
		String msg ;
		List<ProductDto> data = new ArrayList<ProductDto>();

        try{
			List<ProductDto> productList = productService.getAllProducts();
			System.out.println(">>>>>>>>>>>>>>"+productList);
			status=1;
			msg="상품 리스트 조회성공";
			data=productList;

		} catch(Exception e){
			e.printStackTrace();
			status=2;
			msg="상품 리스트 조회실패";
		}
		resultMap.put("status", status);
		resultMap.put("msg", msg);
		resultMap.put("data", data);
		return ResponseEntity
				.status(HttpStatus.OK)
				.header(HttpHeaders.CONTENT_TYPE, "application/json;charset=UTF-8")
				.body(resultMap);
	
    }

    /*
        상품 전체삭제
    */
   @Operation(summary = "어드민 상품전체삭제")
   @AdminCheck("ADMIN")
   @DeleteMapping("/deleteAll")
   public ResponseEntity<Map<String,Object>> deleteAll(){
    Map<String, Object> resultMap = new HashMap<>();
		int status ;
		String msg ;
        long count;
        
        try{
            long countAll = productService.deleteAll();
			status=1;
			msg="상품 전체삭제 성공!";
            count=countAll;

		} catch(Exception e){
			e.printStackTrace();
			status=2;
			msg="상품 전체삭제 살패";
            count=0; // 실패시 0으로 선언
		}
		resultMap.put("status", status);
		resultMap.put("msg", msg);
		resultMap.put("count", count);
		return ResponseEntity
				.status(HttpStatus.OK)
				.header(HttpHeaders.CONTENT_TYPE, "application/json;charset=UTF-8")
				.body(resultMap);
	
    }

        
   }


