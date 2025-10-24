package org.giftregistry.backend.controller;

import jakarta.servlet.http.HttpServletResponse;
import org.giftregistry.backend.entity.userauth.UserLoginDetail;
import org.giftregistry.backend.service.userauth.UserLoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user/")
public class UserController {

    @Autowired
    private UserLoginService userLoginService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("sign-up")
    public ResponseEntity<String> signUp(@RequestBody UserLoginDetail userLoginDetail){
        if(userLoginService.isExist(userLoginDetail.getEmailId())==true){
            return ResponseEntity.status(HttpServletResponse.SC_CONFLICT).body("EmailId exists already");
        }
        userLoginService.saveNewUser(userLoginDetail);
        return ResponseEntity.ok("User Signup Successfull!!!");
    }

    @GetMapping("check")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<String> check(){
        return ResponseEntity.ok("You are authorized to check!");
    }

    @PostMapping("change-role")
    public ResponseEntity<String> changeRole(@AuthenticationPrincipal UserLoginDetail userLoginDetail,@RequestParam("role") String role){
        String emailId=userLoginDetail.getEmailId();
        userLoginService.changeRole(emailId,role);
        return ResponseEntity.ok("Role is changed");
    }



}
