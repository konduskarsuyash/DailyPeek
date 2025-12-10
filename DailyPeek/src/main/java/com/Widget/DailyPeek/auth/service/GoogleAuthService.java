package com.Widget.DailyPeek.auth.service;




import com.Widget.DailyPeek.auth.dto.AuthResponse;
import com.Widget.DailyPeek.auth.jwt.JwtUtil;
import com.Widget.DailyPeek.auth.model.User;
import com.Widget.DailyPeek.auth.repository.UserRepository;
import com.google.api.client.googleapis.auth.oauth2.*;
import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.json.jackson2.JacksonFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.time.LocalDateTime;

@Service
public class GoogleAuthService {

    private static final String GOOGLE_CLIENT_ID = "<your-google-client-id>";

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse verifyAndLogin(String idTokenString) {
        try {
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                    GoogleNetHttpTransport.newTrustedTransport(),
                    JacksonFactory.getDefaultInstance()
            )
                    .setAudience(Collections.singletonList(GOOGLE_CLIENT_ID))
                    .build();

            GoogleIdToken idToken = verifier.verify(idTokenString);
            if (idToken == null) throw new RuntimeException("Invalid Google token");

            GoogleIdToken.Payload payload = idToken.getPayload();

            String email = payload.getEmail();
            String googleId = payload.getSubject();
            String fullName = (String) payload.get("name");

            User user = repo.findByGoogleId(googleId).orElseGet(() -> {

                String baseUsername = email.split("@")[0];
                String username = baseUsername;

                int suffix = 1;
                while (repo.findByUsername(username).isPresent()) {
                    username = baseUsername + suffix;
                    suffix++;
                }

                User u = User.builder()
                        .email(email)
                        .googleId(googleId)
                        .fullName(fullName)
                        .username(username)
                        .createdAt(LocalDateTime.now())
                        .build();

                return repo.save(u);
            });

            String jwt = jwtUtil.generateToken(user.getId().toString(), user.getEmail());

            return new AuthResponse(
                    jwt,
                    user.getId().toString(),
                    user.getEmail(),
                    user.getUsername(),
                    user.getFullName()
            );

        } catch (Exception e) {
            throw new RuntimeException("Google token verification failed");
        }
    }
}


