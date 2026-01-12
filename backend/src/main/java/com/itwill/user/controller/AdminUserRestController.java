package com.itwill.user.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itwill.user.UserService;
import com.itwill.user.controller.interceptor.AdminCheck;
import com.itwill.user.controller.interceptor.LoginCheck;
import com.itwill.user.dto.UserDto;
import com.itwill.user.exception.UnauthorizedUserException;

import io.swagger.v3.oas.annotations.Operation;
import jakarta.servlet.http.HttpSession;

/*
POST 	/user/login 			- 로그인
GET 	/user 			        - 회원리스트 
GET 	/user/login 			- 로그인체크 
GET   	/user/logout			- 로그아웃
POST 	/user 					- 회원가입
PUT 	/user/{userId} 			- 회원수정
GET 	/user/{userId} 			- 회원정보보기
DELETE 	/user/{userId} 			- Delete the user with {userId} 
*/
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")

@RestController
@RequestMapping("admin/users")
public class AdminUserRestController {
	private final UserService userService;

	public AdminUserRestController(UserService userService) {
		this.userService = userService;
	}

	@Operation(summary = "회원탈퇴")
	@LoginCheck
	@AdminCheck("ADMIN") // 역할 체크 추가 
	@DeleteMapping("/{userId}")
	public ResponseEntity<Response> user_remove_action(@PathVariable("userId") String userId,
			HttpSession session)
			throws Exception {
		userService.remove(userId);

		Response response = new Response();
		response.setStatus(ResponseStatusCode.DELETE_USER);
		response.setMessage("관리자 회원 삭제 완료");
		response.setData(userId);

		return ResponseEntity.ok(response);
	}

	@Operation(summary = "회원리스트")
	@LoginCheck
	@AdminCheck("ADMIN") // 역할 체크 추가 
	@GetMapping
	public ResponseEntity<Response> user_list(HttpSession session)
			throws Exception, UnauthorizedUserException {

		List<UserDto> userDtoList = userService.findUserList();

		Response response = new Response();
		response.setStatus(ResponseStatusCode.READ_USER);
		response.setMessage(ResponseMessage.READ_USER);
		response.setData(userDtoList);
		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}

}
