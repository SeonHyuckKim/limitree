package com.itwill.user;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.itwill.user.entity.User;
import com.itwill.user.entity.UserRole;
import com.itwill.user.repository.UserRepository;

@SpringBootTest
class UserRepositoryTest {
	@Autowired
	private UserRepository userRepository;

	// @Test
	void testSave() {
		for (int i = 1; i < 10; i++) {
			User user = User.builder()
					.email("guard" + i + "@aaa.com")
					.password("1111")
					.name("guard" + i)
					.userId("guard" + i)
					.build();
			user.addRole(UserRole.USER);
			user.addRole(UserRole.MANAGER);
			userRepository.save(user);
		}

	}

	@Test
	void testRead() {

		User user = userRepository.findById("guard3").get();
		System.out.println(user.getRoles());

	}

}
