package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.enums.RoleName;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class UserCreateRequestDtoTest {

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
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("john123");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullUsername() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankUsername() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectUsernameShorterThan3Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("ab");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectUsernameLongerThan100Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("a".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptUsernameWith3Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("abc");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptUsernameWith100Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setUsername("a".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        UserCreateRequestDto dto = createValidDto();
        dto.setEmail("john@example.com");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmail() {
        UserCreateRequestDto dto = createValidDto();
        dto.setEmail(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmail() {
        UserCreateRequestDto dto = createValidDto();
        dto.setEmail("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        UserCreateRequestDto dto = createValidDto();
        dto.setEmail("invalid-email");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan150Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setEmail("a".repeat(140) + "@example.com");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPassword() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("Password123");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPassword() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankPassword() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPasswordShorterThan8Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("Pass123");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPasswordLongerThan100Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("a".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPasswordWith8Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("Pass1234");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPasswordWith100Characters() {
        UserCreateRequestDto dto = createValidDto();
        dto.setPassword("a".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidRoles() {
        UserCreateRequestDto dto = createValidDto();
        dto.setRoles(Set.of(RoleName.values()[0]));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullRoles() {
        UserCreateRequestDto dto = createValidDto();
        dto.setRoles(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyRoles() {
        UserCreateRequestDto dto = createValidDto();
        dto.setRoles(Set.of());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptDefaultEnabledValue() {
        UserCreateRequestDto dto = createValidDto();

        assertTrue(dto.isEnabled());
    }

    private UserCreateRequestDto createValidDto() {
        UserCreateRequestDto dto = new UserCreateRequestDto();
        dto.setUsername("john123");
        dto.setEmail("john@example.com");
        dto.setPassword("Password123");
        dto.setRoles(Set.of(RoleName.values()[0]));
        return dto;
    }
}