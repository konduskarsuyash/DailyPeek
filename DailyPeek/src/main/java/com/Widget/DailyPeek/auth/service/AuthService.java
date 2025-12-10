package com.Widget.DailyPeek.auth.service;


import com.Widget.DailyPeek.auth.dto.*;
import com.Widget.DailyPeek.auth.jwt.JwtUtil;
import com.Widget.DailyPeek.auth.model.User;
import com.Widget.DailyPeek.auth.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    @Transactional
    public AuthResponse signup(SignupRequest req) {
        System.out.println("Signup request received for email: " + req.getEmail());
        if (repo.findByEmail(req.getEmail()).isPresent())
            throw new RuntimeException("Email already registered");

        if (repo.findByUsername(req.getUsername()).isPresent())
            throw new RuntimeException("Username already taken");

        String hashed = BCrypt.hashpw(req.getPassword(), BCrypt.gensalt());

        User user = User.builder()
                .email(req.getEmail())
                .passwordHash(hashed)
                .fullName(req.getFullName())
                .username(req.getUsername())
                .createdAt(LocalDateTime.now())
                .build();

        repo.save(user);

        String token = jwtUtil.generateToken(user.getId().toString(), user.getEmail());

        return new AuthResponse(
                token,
                user.getId().toString(),
                user.getEmail(),
                user.getUsername(),
                user.getFullName()
        );
    }

    public AuthResponse login(LoginRequest req) {

        User user = repo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!BCrypt.checkpw(req.getPassword(), user.getPasswordHash()))
            throw new RuntimeException("Invalid credentials");

        String token = jwtUtil.generateToken(user.getId().toString(), user.getEmail());

        return new AuthResponse(
                token,
                user.getId().toString(),
                user.getEmail(),
                user.getUsername(),
                user.getFullName()
        );
    }
}

