package org.giftregistry.backend.security.jwt;

import org.springframework.security.authentication.AbstractAuthenticationToken;

public class JWTAuthenticationToken extends AbstractAuthenticationToken {

    private final Object principal;
    private final Object credentials;
    private final Object token;
    public JWTAuthenticationToken(Object principal,Object credentials,Object token){
        super(null);
        this.principal=principal;
        this.credentials=credentials;
        this.token=token;
        setAuthenticated(false);
    }
    public JWTAuthenticationToken(Object principal,Object credentials){
        this(principal,credentials,null);
    }
    public JWTAuthenticationToken(Object token){
        this(null,null,token);
    }
    @Override
    public Object getCredentials() {
        return this.credentials;
    }

    @Override
    public Object getPrincipal() {
        return this.principal;
    }
}
