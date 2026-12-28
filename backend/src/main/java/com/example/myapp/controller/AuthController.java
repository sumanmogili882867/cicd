
package com.example.myapp.controller;

import com.example.myapp.model.User;
import com.example.myapp.service.AuthService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {

        this.authService = authService;

    }

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        try {

            User savedUser = authService.register(user);

            return ResponseEntity.ok(
                    Map.of(
                        "message", "Registration successful",
                        "userId", savedUser.getId()
                    )
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));

        }
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String password = request.get("password");

        if (email == null || password == null) {

            return ResponseEntity.badRequest()
                    .body(Map.of(
                        "error", "Email and password required"
                    ));

        }

        boolean valid = authService.login(email, password);

        if (valid) {

            return ResponseEntity.ok(
                    Map.of("message", "Login successful")
            );

        }

        return ResponseEntity.status(401)
                .body(Map.of(
                    "error", "Invalid email or password"
                ));
    }
}
