package org.giftregistry.backend.util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

@Component
public class JWTUtil {

    private static final String secretKey="gift-registry-super-secret-key-1234567890";
    private static final Key key= Keys.hmacShaKeyFor(secretKey.getBytes(StandardCharsets.UTF_8));

    public String generateToken(String userName,long expiryMinutes){
        return Jwts.builder()
                .setSubject(userName)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis()+expiryMinutes*60*1000)) // in Milli seconds
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims validateAndExtractClaims(Object token) throws JwtException{

            return Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws((String)token)
                    .getBody();
    }

    public String extractEmailId(Object token) throws JwtException{
        Claims claims=validateAndExtractClaims(token);
        if(claims==null) return null;
        return claims.getSubject();
    }
}
