package org.giftregistry.backend.security.jwt;

import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import org.giftregistry.backend.exception.BadCredentialsException;
import org.giftregistry.backend.util.JWTUtil;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

public class JWTValidationProvider implements AuthenticationProvider {

    private final UserDetailsService userDetailsService;
    private final JWTUtil jwtUtil;

    public JWTValidationProvider(UserDetailsService userDetailsService,JWTUtil jwtUtil){
        this.userDetailsService=userDetailsService;
        this.jwtUtil=jwtUtil;
    }

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        String emailId="";
        try{
            emailId=jwtUtil.extractEmailId(authentication.getCredentials());
        }catch(ExpiredJwtException e){
            throw new BadCredentialsException("Expired JWT Token!!!");
        }catch(JwtException e){
            throw new BadCredentialsException("Invalid JWT Token!!!");
        }
        UserDetails userDetails=userDetailsService.loadUserByUsername(emailId);
        return new UsernamePasswordAuthenticationToken(userDetails,null,userDetails.getAuthorities());
    }

    @Override
    public boolean supports(Class<?> authentication) {
        return JWTValidationToken.class.isAssignableFrom(authentication);
    }
}
