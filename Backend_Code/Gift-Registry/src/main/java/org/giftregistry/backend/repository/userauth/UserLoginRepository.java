package org.giftregistry.backend.repository.userauth;

import org.giftregistry.backend.entity.userauth.UserLoginDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserLoginRepository extends JpaRepository<UserLoginDetail, String> {

    Optional<UserLoginDetail> findByEmailId(String emailId);

    boolean existsByEmailId(String emailId);

}
