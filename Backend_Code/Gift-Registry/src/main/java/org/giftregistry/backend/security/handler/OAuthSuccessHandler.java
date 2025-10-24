package org.giftregistry.backend.security.handler;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.giftregistry.backend.service.userauth.UserLoginService;
import org.giftregistry.backend.util.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuthSuccessHandler implements AuthenticationSuccessHandler {

    private final JWTUtil jwtUtil;
    private final UserLoginService userLoginService;

    @Autowired
    public OAuthSuccessHandler(JWTUtil jwtUtil,UserLoginService userLoginService){
        this.jwtUtil=jwtUtil;
        this.userLoginService=userLoginService;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {

        OAuth2AuthenticationToken authToken=(OAuth2AuthenticationToken) authentication;

        if(authToken.getPrincipal() instanceof OidcUser){
            OidcUser user=(OidcUser) authToken.getPrincipal();
            String emailId=user.getAttribute("email");
            if(emailId==null){
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write("EmailId already exists!!! Try signin with different account");
                return;
            }
            userLoginService.saveIfNotExists(emailId);
            String token = jwtUtil.generateToken(emailId, 1);
            String refreshToken=jwtUtil.generateToken(emailId,7*24*60);
            response.setHeader("Authorization","Bearer "+token);
            Cookie cookie=new Cookie("refresh-token",refreshToken);
            cookie.setHttpOnly(true);
            cookie.setMaxAge(7*24*60);
            cookie.setPath("/api/user/refresh-token");
            response.addCookie(cookie);
        }else{
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("OAuth Sign In Failed!!!");
        }
    }
}
