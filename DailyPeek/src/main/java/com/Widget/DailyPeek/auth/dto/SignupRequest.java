package com.Widget.DailyPeek.auth.dto;

import lombok.Data;

@Data
public class SignupRequest {
    private String username;
    private String fullName;
    private String email;
    private String password;
}

