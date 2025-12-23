package com.itwill.product.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itwill.product.dto.ProductDto;
import com.itwill.product.service.ProductService;

import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/product")
public class ProductRestController {

private final ProductService productService;

@Operation(summary = "상품 등록")
@PostMapping
public ResponseEntity<Map<String,Object>> productInsert(@RequestBody ProductDto productDto ){
    Map<String, Object> resultMap = new HashMap<>();
		int status = 1;
		String msg = "성공";
		List<ProductDto> data = new ArrayList<ProductDto>();
		/******************************************/
		try {
			ProductDto insertProductDto = productService.insertProduct(productDto);
			System.out.println(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>"+insertProductDto);
			status=1;
			msg="물건등록성공";
			//data.add(productDto);
		} catch (Exception e) {
			e.printStackTrace();
			status=2;
			msg="물건등록실패";
		}
		/******************************************/
		resultMap.put("status", status);
		resultMap.put("msg", msg);
		resultMap.put("data", data);
		return ResponseEntity
				.status(HttpStatus.CREATED)
				.header(HttpHeaders.CONTENT_TYPE, "application/json;charset=UTF-8")
				.body(resultMap);
	}
} 


