package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.enums.RoleName;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class UserUpdateRequestDtoTest {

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
    void shouldAcceptValidUsername() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("john123");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullUsername() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankUsername() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectUsernameShorterThan3Characters() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("ab");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectUsernameLongerThan100Characters() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("a".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptUsernameWith3Characters() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("abc");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptUsernameWith100Characters() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setUsername("a".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setEmail("john@example.com");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmail() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setEmail(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmail() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setEmail("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setEmail("invalid-email");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan150Characters() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setEmail("a".repeat(140) + "@example.com");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidRoles() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setRoles(Set.of(RoleName.values()[0]));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullRoles() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setRoles(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyRoles() {
        UserUpdateRequestDto dto = createValidDto();
        dto.setRoles(Set.of());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptDefaultEnabledValue() {
        UserUpdateRequestDto dto = createValidDto();

        assertFalse(dto.isEnabled());
    }

    private UserUpdateRequestDto createValidDto() {
        UserUpdateRequestDto dto = new UserUpdateRequestDto();
        dto.setUsername("john123");
        dto.setEmail("john@example.com");
        dto.setRoles(Set.of(RoleName.values()[0]));
        return dto;
    }
}