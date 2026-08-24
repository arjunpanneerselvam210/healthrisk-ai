package com.healthrisk.service;

import com.healthrisk.dto.LoginRequest;
import com.healthrisk.dto.RegisterRequest;
import com.healthrisk.dto.UserResponse;
import com.healthrisk.entity.User;
import com.healthrisk.exception.DuplicateEmailException;
import com.healthrisk.exception.InvalidCredentialsException;
import com.healthrisk.exception.ResourceNotFoundException;
import com.healthrisk.repository.UserRepository;
import org.springframework.stereotype.Service;

/**
 * Contains the business logic for registering, logging in,
 * and looking up users. Kept simple - no interfaces, no extra layers.
 */
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException("An account with this email already exists");
        }

        User user = new User(request.getName(), request.getEmail(), request.getPassword());
        User saved = userRepository.save(user);
        return new UserResponse(saved);
    }

    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        return new UserResponse(user);
    }

    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return new UserResponse(user);
    }

    // Used internally by AssessmentService to confirm a user exists
    public User getUserEntityById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }
}
