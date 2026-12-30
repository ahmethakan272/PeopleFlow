package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.LoginRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class LoginRequestDtoTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    @Test
    void shouldAcceptValidLoginRequest() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("testuser");
        dto.setPassword("Test123!");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullUsername() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername(null);
        dto.setPassword("Test123!");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankUsername() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("   ");
        dto.setPassword("Test123!");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectUsernameLongerThan100Characters() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("a".repeat(101));
        dto.setPassword("Test123!");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptUsernameWith100Characters() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("a".repeat(100));
        dto.setPassword("Test123!");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPassword() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("testuser");
        dto.setPassword(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankPassword() {
        LoginRequestDto dto = new LoginRequestDto();
        dto.setUsername("testuser");
        dto.setPassword("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }
}