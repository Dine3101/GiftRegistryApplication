package org.giftregistry.backend.configuration.security;

import jakarta.servlet.http.HttpServletRequest;
import org.giftregistry.backend.security.handler.RoleBasedAccessDeniedHandler;
import org.giftregistry.backend.security.jwt.*;
import org.giftregistry.backend.security.handler.OAuthSuccessHandler;
import org.giftregistry.backend.util.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.security.web.util.matcher.OrRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfiguration {
    private final UserDetailsService userDetailsService;
    private final JWTUtil jwtUtil;
    private final OAuthSuccessHandler oauthSuccessHandler;

    private final static RequestMatcher PUBLIC_ENDPOINT_MATCHER=new OrRequestMatcher(
      new AntPathRequestMatcher("/api/user/sign-up")
    );

    @Autowired
    public SecurityConfiguration(UserDetailsService userDetailsService, JWTUtil jwtUtil,OAuthSuccessHandler oauthSuccessHandler){
        this.userDetailsService=userDetailsService;
        this.jwtUtil=jwtUtil;
        this.oauthSuccessHandler=oauthSuccessHandler;
    }
    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public JWTAuthenticationProvider jwtAuthenticationProvider(){
        return new JWTAuthenticationProvider(userDetailsService,passwordEncoder());
    }

    @Bean
    public JWTValidationProvider jwtValidationProvider(){
        return new JWTValidationProvider(userDetailsService,jwtUtil);
    }

    @Bean
    public RoleBasedAccessDeniedHandler accessDeniedHandler(){
        return new RoleBasedAccessDeniedHandler();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception{

        AuthenticationManager authManager=authenticationManager();

        JWTAuthenticationFilter jwtAuthenticationFilter=new JWTAuthenticationFilter(authManager,jwtUtil);
        JWTValidationFilter jwtValidationFilter=new JWTValidationFilter(authManager);
        JWTRefreshTokenFilter jwtRefreshTokenFilter=new JWTRefreshTokenFilter(authManager,jwtUtil);

        http.authorizeHttpRequests(auth->auth
                .requestMatchers("/api/user/sign-up").permitAll()
                .anyRequest().authenticated())
                .sessionManagement(session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .csrf(csrf->csrf.disable())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .addFilterAfter(jwtValidationFilter,JWTAuthenticationFilter.class)
                .addFilterBefore(jwtRefreshTokenFilter, JWTValidationFilter.class)
                .oauth2Login(oauth->oauth.successHandler(oauthSuccessHandler))
                .exceptionHandling(ex->ex.accessDeniedHandler(accessDeniedHandler()));

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(){
        return new ProviderManager(Arrays.asList(jwtAuthenticationProvider(),jwtValidationProvider()));
    }

    public static boolean isPublicEndPoint(HttpServletRequest request){
        return PUBLIC_ENDPOINT_MATCHER.matches(request);
    }

}
