package com.itwill.user.controller.interceptor;

import java.util.Optional;

import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;

import com.itwill.user.entity.User;
import com.itwill.user.exception.UnauthorizedUserException;
import com.itwill.user.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

/*
    역할 기반 접근 제어 인터셉터
    @AdminCheck 어노테이션이 붙은 메서드에 대해 사용자의 역할을 검증 
*/
public class RoleCheckInterceptor implements HandlerInterceptor{

    private UserRepository userRepository;

    public RoleCheckInterceptor(UserRepository userRepository) {
        this.userRepository = userRepository;
        System.out.println("### RoleCheckInterceptor() 생성자");
    }

     @Override
    public boolean preHandle(HttpServletRequest request, 
                            HttpServletResponse response, 
                            Object handler) throws Exception {
        
        System.out.println("### RoleCheckInterceptor.preHandle() 메서드");
        
        // 1. HandlerMethod 타입 체크
        if (!(handler instanceof HandlerMethod)) {
            return true;
        }
        
        HandlerMethod handlerMethod = (HandlerMethod) handler;
        
        // 2. @AdminCheck 어노테이션 확인
        AdminCheck adminCheck = handlerMethod.getMethodAnnotation(AdminCheck.class);
        
        // 3. @AdminCheck 어노테이션이 없으면 통과
        if (adminCheck == null) {
            System.out.println("### RoleCheckInterceptor: @AdminCheck 없는 경우");
            return true;
        }
        
        System.out.println("### RoleCheckInterceptor: @AdminCheck 있는 경우 - 역할 검증 시작");
        
        // 4. 세션에서 사용자 ID 가져오기
        HttpSession session = request.getSession();
        String sUserId = (String) session.getAttribute("sUserId");
        
        if (sUserId == null) {
            System.out.println("### RoleCheckInterceptor: 로그인하지 않은 사용자");
            throw new UnauthorizedUserException("로그인이 필요합니다.");
        }
        
        // 5. DB에서 사용자 정보 조회 및 역할 확인
        Optional<User> optionalUser = userRepository.findById(sUserId);
        if (optionalUser.isEmpty()) {
            System.out.println("### RoleCheckInterceptor: 존재하지 않는 사용자");
            throw new UnauthorizedUserException("사용자를 찾을 수 없습니다.");
        }
        
        User user = optionalUser.get();
        String userRole = user.getRole();
        String requiredRole = adminCheck.value(); // 어노테이션에서 요구하는 역할
        
        System.out.println("### RoleCheckInterceptor: 사용자 역할=" + userRole + ", 필요 역할=" + requiredRole);
        
        // 6. 역할 검증
        if (userRole == null || !userRole.equals(requiredRole)) {
            System.out.println("### RoleCheckInterceptor: 권한 없음");
            throw new UnauthorizedUserException("관리자 권한이 필요합니다.");
        }
        
        System.out.println("### RoleCheckInterceptor: 권한 검증 성공");
        return true;
    }
}


