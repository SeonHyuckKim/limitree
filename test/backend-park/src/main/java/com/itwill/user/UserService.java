package com.itwill.user;

import java.util.List;

import com.itwill.user.dto.UserDto;

import com.itwill.user.exception.ExistedUserException;

public interface UserService {

	/*
	 * 회원가입
	 */
	int create(UserDto userDto) throws ExistedUserException, Exception;

	/*
	 * 회원로그인
	 * 0:아이디존재안함
	 * 1:패쓰워드 불일치
	 * 2:로그인성공(세션)
	 */
	int login(String userId, String password) throws Exception;

	/*
	 * 회원상세보기
	 */
	UserDto findUser(String userId) throws Exception;

	/*
	 * 회원수정
	 */
	int update(UserDto user) throws Exception;

	/*
	 * 회원탈퇴
	 */
	int remove(String userId) throws Exception;

	/*
	 * 아이디중복체크
	 */
	boolean isDuplicateId(String userId) throws Exception;

	List<UserDto> findUserList() throws Exception;
}