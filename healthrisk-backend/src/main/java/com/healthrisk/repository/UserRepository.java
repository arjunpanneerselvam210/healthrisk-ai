package com.healthrisk.repository;

import com.healthrisk.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Handles database access for the User entity.
 * Spring Data JPA automatically implements this interface at runtime.
 */
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
