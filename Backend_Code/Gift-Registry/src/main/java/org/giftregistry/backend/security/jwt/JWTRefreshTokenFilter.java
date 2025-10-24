package org.giftregistry.backend.security.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.giftregistry.backend.util.JWTUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

public class JWTRefreshTokenFilter extends OncePerRequestFilter {

    private final AuthenticationManager authenticationManager;

    private final JWTUtil jwtUtil;

    public JWTRefreshTokenFilter(AuthenticationManager authenticationManager,JWTUtil jwtUtil){
        this.authenticationManager=authenticationManager;
        this.jwtUtil=jwtUtil;
    }
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        if(!request.getServletPath().equals("/api/user/refresh-token")){
            filterChain.doFilter(request,response);
            return;
        }

        String refreshToken=extractRefreshToken(request);
        if(refreshToken==null){
            SecurityContextHolder.clearContext();
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("Invalid Refresh token");
            return;
        }

        try{
            Authentication authResult=authenticationManager.authenticate(new JWTValidationToken(refreshToken));
            if(authResult.isAuthenticated()){
                String newToken=jwtUtil.generateToken(authResult.getName(),24*60);
                String newRefreshToken=jwtUtil.generateToken(authResult.getName(),7*24*60);
                response.setHeader("Authorization","Bearer "+newToken);
                Cookie cookie=new Cookie("refresh-token",newRefreshToken);
                cookie.setHttpOnly(true);
                cookie.setMaxAge(7*24*60);
                cookie.setPath("/api/user/refresh-token");
                response.addCookie(cookie);
            }
        }catch(AuthenticationException e){
            SecurityContextHolder.clearContext();
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write(e.getMessage());
            return;
        }

    }

    private String extractRefreshToken(HttpServletRequest request){
        Cookie[] cookies= request.getCookies();
        if(cookies==null) return null;

        for(Cookie cookie:cookies){
            if(cookie.getName().equals("refresh-token")){
                return cookie.getValue();
            }
        }
        return null;
    }
}
