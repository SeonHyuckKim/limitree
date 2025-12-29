package com.itwill.user.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.itwill.user.UserService;
import com.itwill.user.controller.interceptor.LoginCheck;
import com.itwill.user.dto.UserDto;
import com.itwill.user.exception.ExistedUserException;
import com.itwill.user.exception.PasswordMismatchException;
import com.itwill.user.exception.UnauthorizedUserException;
import com.itwill.user.exception.UserNotFoundException;
import com.itwill.user.repository.UserRepository;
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
@CrossOrigin(
    origins = "http://localhost:3000",
    allowCredentials = "true"
)

@RestController
@RequestMapping("/user")
public class UserRestController {
	private final UserService userService;
	
	public UserRestController(UserService userService){
		this.userService=userService;
	}


	@Operation(summary = "회원가입")
	@PostMapping
	public ResponseEntity<Response> user_write_action(@RequestBody UserDto userDto)
			throws ExistedUserException, Exception {
		userService.create(userDto);
		Response response = new Response();
		response.setStatus(ResponseStatusCode.CREATED_USER);
		response.setMessage(ResponseMessage.CREATED_USER);	
		response.setData(userDto);

		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}

	@Operation(summary = "회원로그인")
	@PostMapping("/login")
	public ResponseEntity<Response> user_login_action(
			@RequestParam(name = "userId") String userId, 
			@RequestParam(name = "password") String password,
			HttpSession session)
			throws UserNotFoundException,PasswordMismatchException,Exception {
		
		userService.login(userId, password);
		session.setAttribute("sUserId", userId);
		UserDto loginUser=userService.findUser(userId);
				
		Response response = new Response();
		response.setStatus(ResponseStatusCode.LOGIN_SUCCESS);
		response.setMessage(ResponseMessage.LOGIN_SUCCESS);
		response.setData(loginUser);
		return ResponseEntity.status(HttpStatus.OK).body(response);
	}

	@Operation(summary = "회원로그아웃")
	@LoginCheck
	@GetMapping("/logout")
	public ResponseEntity<Response> user_logout_action(HttpSession session) throws Exception {
		
		session.invalidate();

		Response response = new Response();
		response.setStatus(ResponseStatusCode.LOGOUT_USER);
		response.setMessage(ResponseMessage.LOGOUT_USER);

		
		return ResponseEntity.ok().body(response);
	}

	@Operation(summary = "회원정보보기")
	@LoginCheck
	@GetMapping("/{userId}")
	public ResponseEntity<Response> user_view(@PathVariable("userId") String userId, HttpSession session)
			throws Exception, UnauthorizedUserException {
		/*********************세션아이디얻기******************/		
		String sUserId = (String)session.getAttribute("sUserId");
		/*****************************************************/			
		UserDto loginUser=userService.findUser(sUserId);
		
		Response response = new Response();
		response.setStatus(ResponseStatusCode.READ_USER);
		response.setMessage(ResponseMessage.READ_USER);
		response.setData(loginUser);

		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}
	@Operation(summary = "회원리스트")
	@LoginCheck
	@GetMapping
	public ResponseEntity<Response> user_list( HttpSession session)
			throws Exception, UnauthorizedUserException {
	
		List<UserDto> userDtoList=userService.findUserList();
		
		Response response = new Response();
		response.setStatus(ResponseStatusCode.READ_USER);
		response.setMessage(ResponseMessage.READ_USER);
		response.setData(userDtoList);
		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}

	@Operation(summary = "회원수정")
	@LoginCheck
	@PutMapping("/{userId}")
	public ResponseEntity<Response> user_modify_action(@PathVariable("userId") String userId,
			@RequestBody UserDto userDto,
			HttpSession session)
			throws Exception {
				
		userDto.setUserId(userId);
		userService.update(userDto);
		
		Response response = new Response();
		response.setStatus(ResponseStatusCode.UPDATE_USER);
		response.setMessage(ResponseMessage.UPDATE_USER);
		response.setData(userDto);
		return ResponseEntity.ok().body(response);
	}

	@Operation(summary = "회원탈퇴")
	@LoginCheck
	@DeleteMapping("/{userId}")
	public ResponseEntity<Response> user_remove_action(@PathVariable("userId") String userId, 
	        											HttpSession session)
			throws Exception {
		/*********************세션아이디얻기******************/		
		String sUserId = (String)session.getAttribute("sUserId");
		/*****************************************************/							
		userService.remove(sUserId);
		session.invalidate();
		
		Response response = new Response();
		response.setStatus(ResponseStatusCode.DELETE_USER);
		response.setMessage(ResponseMessage.DELETE_USER);
		response.setData(userId);
		return ResponseEntity.ok().body(response);
	}

	@Operation(summary = "회원로그인여부체크")
	@GetMapping("/login")
	public ResponseEntity<Response> user_login_check(HttpSession session)
			throws Exception, UserNotFoundException {
		String sUserId=(String)session.getAttribute("sUserId");
		System.out.println(">>> 세션:"+sUserId);
		Response response = new Response();
		if(sUserId==null){
			response.setStatus(ResponseStatusCode.LOGIN_CHECK_FAIL_USER);
			response.setMessage(ResponseMessage.LOGIN_CHECK_FAIL_USER);
		}else{
			UserDto loginUserDto=userService.findUser(sUserId);
			response.setStatus(ResponseStatusCode.LOGIN_CHECK_SUCCESS_USER);
			response.setMessage(ResponseMessage.LOGIN_CHECK_SUCCESS_USER);
			response.setData(loginUserDto);
		}		

		ResponseEntity<Response> responseEntity = 
			new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}

}
