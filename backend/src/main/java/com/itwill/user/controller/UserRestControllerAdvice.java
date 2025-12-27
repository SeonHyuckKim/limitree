package com.itwill.user.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.itwill.user.exception.ExistedUserException;
import com.itwill.user.exception.PasswordMismatchException;
import com.itwill.user.exception.UnauthorizedUserException;
import com.itwill.user.exception.UserNotFoundException;
@RestControllerAdvice
public class UserRestControllerAdvice {
	
	@ExceptionHandler(ExistedUserException.class)
	public ResponseEntity<Response> user_existed_exception_handler(ExistedUserException e) {
		Response response = new Response();
		response.setStatus(ResponseStatusCode.CREATE_FAIL_EXISTED_USER);
		response.setMessage(ResponseMessage.CREATE_FAIL_EXISTED_USER);
		response.setData(e.getMessage());
		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}

	@ExceptionHandler(UserNotFoundException.class)
	public ResponseEntity<Response> user_not_found_exception_handler(UserNotFoundException e) {

		Response response = new Response();
		response.setStatus(ResponseStatusCode.LOGIN_FAIL_NOT_FOUND_USER);
		response.setMessage(ResponseMessage.LOGIN_FAIL_NOT_FOUND_USER);
		response.setData(e.getMessage());
		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}

	@ExceptionHandler(PasswordMismatchException.class)
	public ResponseEntity<Response> user_password_mismatch_exception_handler(PasswordMismatchException e) {
		Response response = new Response();
		response.setStatus(ResponseStatusCode.LOGIN_FAIL_PASSWORD_MISMATCH_USER);
		response.setMessage(ResponseMessage.LOGIN_FAIL_PASSWORD_MISMATCH_USER);
		response.setData(e.getMessage());
		ResponseEntity<Response> responseEntity = new ResponseEntity<Response>(response, HttpStatus.OK);
		return responseEntity;
	}
	@ExceptionHandler(UnauthorizedUserException.class)
	public ResponseEntity<Response> user_unauthrize_exception_handler(UnauthorizedUserException e) {
		Response response = new Response();
		response.setStatus(ResponseStatusCode.UNAUTHORIZED_USER);
		response.setMessage(e.getMessage());
		return new ResponseEntity<Response>(response, HttpStatus.OK);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Response> user_exception_handler(Exception e) {
		Response response = new Response();
		response.setStatus(ResponseStatusCode.UNKNOWN_EXCEPTION);
		response.setMessage(ResponseMessage.UNKNOWN_EXCEPTION);
		response.setData(e.getMessage());
		return new ResponseEntity<Response>(response, HttpStatus.BAD_REQUEST);
	}
}
