package org.example.peopleflow.unitTests;

import org.example.peopleflow.config.PasswordEncoderConfig;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;

class PasswordEncoderConfigTest {

    @Test
    void shouldCreatePasswordEncoder() {
        PasswordEncoderConfig config = new PasswordEncoderConfig();
        PasswordEncoder encoder = config.passwordEncoder();

        assertNotNull(encoder);
    }

    @Test
    void shouldEncodePassword() {
        PasswordEncoderConfig config = new PasswordEncoderConfig();
        PasswordEncoder encoder = config.passwordEncoder();

        String rawPassword = "Test123!";
        String encodedPassword = encoder.encode(rawPassword);

        assertNotNull(encodedPassword);
        assertNotEquals(rawPassword, encodedPassword);
    }

    @Test
    void shouldMatchEncodedPassword() { // şifreli ile orjinali karşılaştır
        PasswordEncoderConfig config = new PasswordEncoderConfig();
        PasswordEncoder encoder = config.passwordEncoder();

        String rawPassword = "Test123!";
        String encodedPassword = encoder.encode(rawPassword);

        assertTrue(encoder.matches(rawPassword, encodedPassword));
    }

    @Test
    void shouldNotMatchIncorrectPassword() {
        PasswordEncoderConfig config = new PasswordEncoderConfig();
        PasswordEncoder encoder = config.passwordEncoder();

        String encodedPassword = encoder.encode("Test123!");

        assertFalse(encoder.matches("Wrong123!", encodedPassword));
    }
}