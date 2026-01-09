package com.itwill.user;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itwill.user.dto.UserDto;
import com.itwill.user.entity.User;
import com.itwill.user.exception.ExistedUserException;
import com.itwill.user.exception.PasswordMismatchException;
import com.itwill.user.exception.UserNotFoundException;
import com.itwill.user.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {
	@Autowired
	private UserRepository userRepository;

	/*
	 * 회원가입
	 */
	@Override
	public int create(UserDto userDto) throws ExistedUserException {
		if (userRepository.existsById(userDto.getUserId())) {
			throw new ExistedUserException(userDto.getUserId() + " 는 이미존재하는 아이디입니다.");
		}
		// roll 이 null 일경우 기본값 "USER" 설정
		if (userDto.getRole() ==null || userDto.getRole().isEmpty()) {
			userDto.setRole("USER");
		}

		User savedUserEntity = userRepository.save(User.toEntity(userDto));
		return 0;
	}

	/*
	 * 회원로그인
	 * 아이디존재안함 --> throw UserNotFoundException
	 * 패쓰워드 불일치--> throw PasswordMismatchException
	 * 로그인성공(세션)
	 */
	@Override
	public int login(String userId, String password) throws UserNotFoundException, PasswordMismatchException {
		Optional<User> optionalUser = userRepository.findById(userId);
		if (optionalUser.isEmpty()) {
			throw new UserNotFoundException(userId + " 는 존재하지않는 아이디 입니다.");
		}
		User userEntity = optionalUser.get();
		if (!userEntity.isMatchPassword(password)) {
			throw new PasswordMismatchException("패쓰워드가 일치하지않습니다.");
		}
		return 0;
	}

	/*
	 * 회원상세보기
	 */
	@Override
	public UserDto findUser(String userId) throws Exception {
		Optional<User> optionalUser = userRepository.findById(userId);
		if (optionalUser.isEmpty()) {
			throw new UserNotFoundException(userId + " 는 존재하지않는 아이디 입니다.");
		}
		return UserDto.toDto(optionalUser.get());
	}

	/*
	 * 회원수정
	 */
	@Override
	public int update(UserDto userDto) throws Exception {
		userRepository.save(User.toEntity(userDto));
		return 0;
	}

	/*
	 * 회원탈퇴
	 */
	@Override
	public int remove(String userId) throws Exception {
		userRepository.deleteById(userId);
		return 0;
	}

	/*
	 * 아이디중복체크
	 */
	@Override
	public boolean isDuplicateId(String userId) throws Exception {
		return userRepository.existsById(userId);
	}

	@Override
	public List<UserDto> findUserList() throws Exception {
		List<UserDto> userDtoList = new ArrayList<UserDto>();
		List<User> userEntityList = userRepository.findAll();
		for (User userEntity : userEntityList) {
			userDtoList.add(UserDto.toDto(userEntity));
		}
		return userDtoList;
	}
}
