package org.giftregistry.backend.security.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.giftregistry.backend.configuration.security.SecurityConfiguration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

public class JWTValidationFilter extends OncePerRequestFilter {

    private final AuthenticationManager authenticationManager;

    public JWTValidationFilter(AuthenticationManager authenticationManager){
        this.authenticationManager=authenticationManager;
    }
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        if(SecurityConfiguration.isPublicEndPoint(request)){
            filterChain.doFilter(request,response);
            return;
        }

        String token=extractToken(request);
        if(token!=null) {
            try {
                Authentication authResult = authenticationManager.authenticate(new JWTValidationToken(token));
                if (authResult.isAuthenticated()) {
                    SecurityContextHolder.getContext().setAuthentication(authResult);
                }
            }catch(AuthenticationException e){
                SecurityContextHolder.clearContext();
                response.setContentType("application/json");
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write(e.getMessage());
                return;
            }
        }else{
            SecurityContextHolder.clearContext();
            response.setContentType("application/json");
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Authorization Token Missing");
            return;
        }
        filterChain.doFilter(request,response);
    }

    private String extractToken(HttpServletRequest request){
        String requestToken=request.getHeader("Authorization");
        if(requestToken!=null && requestToken.startsWith("Bearer ")){
            return requestToken.substring(7);
        }
        return null;
    }
}
