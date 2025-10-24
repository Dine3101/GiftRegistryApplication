package org.giftregistry.backend.security.jwt;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.giftregistry.backend.entity.userauth.UserLoginDetail;
import org.giftregistry.backend.util.JWTUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;


public class JWTAuthenticationFilter extends OncePerRequestFilter {

    private final AuthenticationManager authenticationManager;
    private final JWTUtil jwtUtil;
    public JWTAuthenticationFilter(AuthenticationManager authenticationManager,JWTUtil jwtUtil){
        this.authenticationManager=authenticationManager;
        this.jwtUtil=jwtUtil;
    }
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        if(!request.getServletPath().equals("/api/user/login")){
            filterChain.doFilter(request,response);
            return;
        }

        UserLoginDetail userLoginDetail=new ObjectMapper().readValue(request.getInputStream(),UserLoginDetail.class);
        try {
            Authentication authResult = authenticationManager.authenticate(new JWTAuthenticationToken(userLoginDetail.getUsername(), userLoginDetail.getPassword()));
            if (authResult.isAuthenticated()) {
                String token = jwtUtil.generateToken(authResult.getName(), 24*60);
                String refreshToken=jwtUtil.generateToken(authResult.getName(),7*24*60);
                response.setHeader("Authorization","Bearer "+token);
                Cookie cookie=new Cookie("refresh-token",refreshToken);
                cookie.setHttpOnly(true);
                cookie.setMaxAge(7*24*60);
                cookie.setPath("/api/user/refresh-token");
                response.addCookie(cookie);
            }
        }catch(AuthenticationException e){
            SecurityContextHolder.clearContext();
            response.setContentType("application/json");
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write(e.getMessage());
        }
    }
}
