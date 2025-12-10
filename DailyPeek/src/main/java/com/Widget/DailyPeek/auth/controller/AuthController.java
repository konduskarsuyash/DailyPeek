package com.Widget.DailyPeek.auth.controller;


import com.Widget.DailyPeek.auth.dto.*;
import com.Widget.DailyPeek.auth.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private GoogleAuthService googleAuthService;

    @PostMapping("/signup")
    public AuthResponse signup(@RequestBody SignupRequest req) {
        return authService.signup(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest req) {
        return authService.login(req);
    }

    @PostMapping("/google")
    public AuthResponse googleLogin(@RequestBody String idToken) {
        return googleAuthService.verifyAndLogin(idToken);
    }
}

