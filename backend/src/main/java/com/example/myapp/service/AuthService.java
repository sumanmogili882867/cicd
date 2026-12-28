
package com.example.myapp.service;

import com.example.myapp.model.User;
import com.example.myapp.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // User registration
    public User register(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {

            throw new IllegalArgumentException(
                    "Email already registered");

        }

        user.setPassword(
                passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // User login
    public boolean login(String email, String password) {

        return userRepository.findByEmail(email)
                .map(user ->
                    passwordEncoder.matches(
                        password,
                        user.getPassword()
                    )
                )
                .orElse(false);
    }
}
