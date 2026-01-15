package com.itwill.user.security.filter;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import java.util.Map;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import com.google.gson.Gson;
import com.itwill.user.controller.Response;
import com.itwill.user.controller.ResponseMessage;
import com.itwill.user.controller.ResponseStatusCode;
import com.itwill.user.security.SecurityUser;
import com.itwill.user.util.JWTUtil;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.log4j.Log4j2;

@Log4j2
public class JWTCheckFilter extends OncePerRequestFilter {

  @Override
protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {

  String method = request.getMethod();
  String path = request.getRequestURI();
  log.info("JWTCheckFilter shouldNotFilter - method: {}, path: {}", method, path);

  // 1) Preflight(CORS) OPTIONS는 무조건 제외
  if ("OPTIONS".equalsIgnoreCase(method)) return true;

  // 2) 로그인/회원가입/토큰리프레시(토큰 없어도 되어야 함)
  if (path.equals("/user/login")) return true;
  if ("POST".equalsIgnoreCase(method) && path.equals("/user")) return true;
  if (path.startsWith("/api/member/")) return true;

  // 3) ✅ 공개로 둘 API들(네가 쓰는 것만)
  if ("GET".equalsIgnoreCase(method) && path.equals("/product/list")) return true;
  
  // 카테고리 API 실제 경로에 맞춰서 공개
  if ("GET".equalsIgnoreCase(method) && (
        path.equals("/api/categories") ||
        path.startsWith("/api/categories/")   // /api/categories/tree 포함
  )) return true;

  // 4) ✅ Swagger / 정적 리소스도 필터 제외(원하면)
  if (path.startsWith("/swagger") || path.startsWith("/v3/api-docs") || path.startsWith("/swagger-ui")
      || path.startsWith("/error")) return true;

  // ---------------------------------------
  // 🔒 여기부터는 JWT 검사 대상 URL만 지정
  // ---------------------------------------
  // 예: 보호할 API prefix 목록
  boolean protectedPath =
  path.equals("/user") || 
      path.startsWith("/user/") ||     // /user/{id}, /user/logout, /user/context 등
      path.startsWith("/cart") || path.startsWith("/carts") ||
      path.startsWith("/order") || path.startsWith("/orders") ||
      path.startsWith("/wishlist") ||
      path.startsWith("/compare") ||
      path.startsWith("/admin/") ||    // 관리자 기능
      path.startsWith("/api/") ||
      path.startsWith("/reviews");        // API들은 기본 보호

  // 보호 대상이 아니면 필터 제외
  return !protectedPath;
}

  @Override
  protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
      throws ServletException, IOException {
    log.info("1.------------------------JWTCheckFilter.......................");
    String authHeaderStr = request.getHeader("Authorization");
    log.info("2.------------------------JWTCheckFilter.......................");
    try {
      String accessToken = "";
      if (StringUtils.hasText(authHeaderStr) && authHeaderStr.startsWith("Bearer")) {
        accessToken = authHeaderStr.substring(7);
      }
      log.info("3.------------------------JWTCheckFilter.......................");
      Map<String, Object> claims = JWTUtil.validateToken(accessToken);
      log.info("4.------------------------JWTCheckFilter.......................");
      log.info("JWT claims: " + claims);

      String userid = (String) claims.get("userId");
      String password = (String) claims.get("password");
      String name = (String) claims.get("name");
      String email = (String) claims.get("email");
      Boolean social = (Boolean) claims.get("social");
      List<String> roleNames = (List<String>) claims.get("roleNames");

      SecurityUser securityUser = new SecurityUser(userid, password, name, email, social.booleanValue(), roleNames);

      log.info("-----------------------------------");
      log.info(securityUser);
      log.info(securityUser.getAuthorities());

      UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(securityUser,
          password, securityUser.getAuthorities());
      SecurityContextHolder.getContext().setAuthentication(authenticationToken);
      
      filterChain.doFilter(request, response);

    } catch (Exception e) {

      log.error("JWT Check Error..............");
      log.error("예외객체타입  :" + e.getClass().getSimpleName());
      log.error("예외객체메세지:" + e.getMessage());
      String message = e.getMessage();
      Response response2 = new Response();

      if (message.equals("Expired")) {
        response2.setStatus(ResponseStatusCode.ERROR_EXPIRED_TOKEN);
        response2.setMessage(ResponseMessage.ERROR_EXPIRED_TOKEN);
      } else {
        response2.setStatus(ResponseStatusCode.ERROR_ACCESS_TOKEN);
        response2.setMessage(ResponseMessage.ERROR_ACCESS_TOKEN);
      }

      Gson gson = new Gson();
      String jsonStr = gson.toJson(response2);

      response.setContentType("application/json");
      PrintWriter printWriter = response.getWriter();
      printWriter.println(jsonStr);
      printWriter.close();

    }

  }

}