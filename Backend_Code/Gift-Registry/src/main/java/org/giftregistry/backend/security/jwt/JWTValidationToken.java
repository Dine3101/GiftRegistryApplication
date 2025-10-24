package org.giftregistry.backend.security.jwt;

import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;

import java.util.Collection;

public class JWTValidationToken extends AbstractAuthenticationToken {

    private final Object token;

    public JWTValidationToken(Object token){
        super(null);
        this.token=token;
    }

    public Object getToken(){
        return token;
    }
    @Override
    public Object getCredentials() {
        return token;
    }

    @Override
    public Object getPrincipal() {
        return null;
    }
}
