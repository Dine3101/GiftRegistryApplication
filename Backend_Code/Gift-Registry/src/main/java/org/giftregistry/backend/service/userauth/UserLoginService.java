package org.giftregistry.backend.service.userauth;

import org.giftregistry.backend.entity.userauth.UserLoginDetail;
import org.giftregistry.backend.repository.userauth.UserLoginRepository;
import org.giftregistry.backend.util.Utility;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserLoginService implements UserDetailsService {

    @Autowired
    private UserLoginRepository userLoginRepository;

    @Autowired
    private UserLoginDetail userLoginDetail;


    @Override
    public UserDetails loadUserByUsername(String emailId) throws UsernameNotFoundException {
        return userLoginRepository.findByEmailId(emailId).orElseThrow(()->new UsernameNotFoundException("user with emailId : "+emailId+" not found!"));
    }

    public UserDetails save(UserLoginDetail userLoginDetail){
        return userLoginRepository.save(userLoginDetail);
    }

    public UserDetails saveNewUser(UserLoginDetail userLoginDetail){
        userLoginDetail.setPassword(Utility.encodePassword(userLoginDetail.getPassword()));
        return save(userLoginDetail);
    }

    public boolean isExist(String emailId){
        return userLoginRepository.existsByEmailId(emailId);
    }
    public void saveIfNotExists(String emailId){
        if(isExist(emailId)==true) return;
        userLoginDetail.setDefault();
        userLoginDetail.setEmailId(emailId);
        userLoginDetail.setPassword("OAuthSignInWithGoogle");
        save(userLoginDetail);
    }

    public void changeRole(String emailId,String role){
        UserLoginDetail user= (UserLoginDetail) loadUserByUsername(emailId);
        user.setRole("ROLE_"+role);
        save(user);
    }

}
