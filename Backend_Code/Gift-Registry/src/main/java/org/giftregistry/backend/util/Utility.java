package org.giftregistry.backend.util;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;


public class Utility {

    private static PasswordEncoder passwordEncoder;

    static{
        passwordEncoder=new BCryptPasswordEncoder();
    }

    public static String encodePassword(String password){
        return passwordEncoder.encode(password);
    }

}
