package org.giftregistry.backend.entity.userauth;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.HashSet;
import java.util.Set;

@Component
@Entity
@Table(name="user_login")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserLoginDetail implements UserDetails {

    @Column(name="first_name")
    private String firstName;

    @Column(name="last_name")
    private String lastName;

    @Id
    @Column(name = "email_id")
    private String emailId;

    @Column(name="role")
    private String role;

    @Column(name="phonenumber")
    private String phoneNumber;

    @Column(name="password")
    private String password;


    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {

        Set<GrantedAuthority> authorities=new HashSet<>();
        authorities.add(new SimpleGrantedAuthority(role));
        return authorities;

    }

    @Override
    public String getUsername() {
        return emailId;
    }

    public void setDefault(){
        this.setFirstName("");
        this.setLastName("");
        this.setEmailId("");
        this.setPassword("");
        this.setRole("ROLE_USER");
        this.setPhoneNumber("0000000000");
    }
}

