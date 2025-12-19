package com.itwill.user.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;

import com.itwill.user.CartService;
import com.itwill.user.dto.CartDto;
import com.itwill.user.entity.Cart;
import com.itwill.user.entity.User;

import io.swagger.v3.oas.annotations.Operation;

@RestController
public class CartRestController {
    @Autowired
    private CartService cartService;

	@Operation(summary = "카트 쓰기")
	@PostMapping(value="/cart")
	public ResponseEntity<Map<String, Object>> guest_write_action(@RequestBody CartDto cartDto) {
		Map<String, Object> resultMap = new HashMap<>();
		int status = 1;
		String msg = "성공";
		List<CartDto> data = new ArrayList<CartDto>();
		/******************************************/
		try {
			Long insertCartNo = cartService.cartWrite(cartDto);
			System.out.println(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>"+insertCartNo);
			status=1;
			msg="성공";
			//data.add(cartDto);
		} catch (Exception e) {
			e.printStackTrace();
			status=2;
			msg="카트쓰기실패";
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

    /*8
	@Operation(summary = "카츠 목록", description = "카트 전체를 조회합니다")
	@GetMapping(value = "/cart")
	public ResponseEntity<Map<String, Object>> guest_list() throws Exception {
		Map<String, Object> resultMap = new HashMap<>();
		int status = 1;
		String msg = "성공";
		List<CartDto> data = new ArrayList<CartDto>();
        User user = User.builder()
                    .userId("guard1")
                    .email("guard1")
                    .build();



        
		data = cartService.findCartByUserId("guard1");
        for (CartDto cartDto : data) {
            System.out.println(cartDto.getUser());
        }
		resultMap.put("status", status);
		resultMap.put("msg", msg);
		resultMap.put("data", data);

		return ResponseEntity
				.status(HttpStatus.OK)
				.header(HttpHeaders.CONTENT_TYPE, "application/json;charset=UTF-8")
				.body(resultMap);
	}
                 */
}
