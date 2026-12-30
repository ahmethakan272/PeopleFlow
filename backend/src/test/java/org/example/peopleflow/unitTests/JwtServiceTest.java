package org.example.peopleflow.unitTests;

import org.example.peopleflow.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.Base64;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private JwtService jwtService;
    private UserDetails userDetails;

    @BeforeEach
    void setUp() { //Gizli anahtar olustur her baslamadan once
        String secret = Base64.getEncoder().encodeToString(
                "ThisIsASecretKeyForJwtTesting123456789".getBytes()
        );

        // 1 saat lik
        jwtService = new JwtService(secret, 3600000);

        // Örnek Kullanıcı
        userDetails = User.builder()
                .username("ahmet")
                .password("Password123!")
                .authorities(
                        List.of(
                                new SimpleGrantedAuthority("ROLE_ADMIN"),
                                new SimpleGrantedAuthority("ROLE_USER")
                        )
                )
                .build();
    }

    @Test
    void shouldGenerateToken() {
        String token = jwtService.generateToken(userDetails, 1L);

        assertNotNull(token);
        assertFalse(token.isBlank());
    }

    @Test
    void shouldExtractUsernameFromToken() {
        String token = jwtService.generateToken(userDetails, 1L);

        String username = jwtService.extractUsername(token);

        assertEquals("ahmet", username);
    }

    @Test // Kullanıcı Geçerlimi
    void shouldValidateTokenForCorrectUser() {
        String token = jwtService.generateToken(userDetails, 1L);

        assertTrue(jwtService.isTokenValid(token, userDetails));
    }

    @Test // token baska kullanıcı tarafından dogrulanırmı testi
    void shouldRejectTokenForDifferentUser() {
        String token = jwtService.generateToken(userDetails, 1L);

        UserDetails anotherUser = User.builder()
                .username("mehmet")
                .password("Password123!")
                .authorities("ROLE_USER")
                .build();

        assertFalse(jwtService.isTokenValid(token, anotherUser));
    }

    @Test
    void shouldRejectInvalidToken() {
        assertFalse(jwtService.isTokenValid("invalid.token.value", userDetails));
    }

    @Test
    void shouldExtractUserIdAndRolesFromToken() {
        String token = jwtService.generateToken(userDetails, 1L);

        Long userId = jwtService.extractClaim(
                token,
                claims -> claims.get("userId", Long.class)
        );

        List<?> roles = jwtService.extractClaim(
                token,
                claims -> claims.get("roles", List.class)
        );

        assertEquals(1L, userId);
        assertEquals(List.of("ADMIN", "USER"), roles);
    }

    @Test // token süresi testi
    void shouldRejectExpiredToken() throws InterruptedException {
        JwtService shortLivedJwtService = new JwtService(
                Base64.getEncoder().encodeToString(
                        "ThisIsASecretKeyForJwtTesting123456789".getBytes()
                ),
                1
        );

        String token = shortLivedJwtService.generateToken(userDetails, 1L);

        Thread.sleep(20);

        assertFalse(shortLivedJwtService.isTokenValid(token, userDetails));
    }
}