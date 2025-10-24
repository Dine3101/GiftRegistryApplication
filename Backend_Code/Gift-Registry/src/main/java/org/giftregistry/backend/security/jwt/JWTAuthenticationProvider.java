package org.giftregistry.backend.security.jwt;

import org.giftregistry.backend.exception.BadCredentialsException;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;

public class JWTAuthenticationProvider implements AuthenticationProvider {

    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;

    public JWTAuthenticationProvider(UserDetailsService userDetailsService,PasswordEncoder passwordEncoder){
        this.userDetailsService=userDetailsService;
        this.passwordEncoder=passwordEncoder;
    }

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        Object principal=authentication.getPrincipal();
        Object credentials=authentication.getCredentials();
        UserDetails userDetails=userDetailsService.loadUserByUsername((String)principal);

        if(!passwordEncoder.matches((String)credentials,userDetails.getPassword())){
            throw new BadCredentialsException("Incorrect Password!!!");
        }

        return new UsernamePasswordAuthenticationToken(userDetails,null,userDetails.getAuthorities());
    }

    @Override
    public boolean supports(Class<?> authentication) {
        return JWTAuthenticationToken.class.isAssignableFrom(authentication);
    }
}
