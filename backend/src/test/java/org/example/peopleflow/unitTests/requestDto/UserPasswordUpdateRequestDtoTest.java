package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.UserPasswordUpdateRequestDto;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class UserPasswordUpdateRequestDtoTest {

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
    void shouldAcceptValidPasswords() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("NewPassword123");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCurrentPassword() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setNewPassword("NewPassword123");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankCurrentPassword() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("   ");
        dto.setNewPassword("NewPassword123");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullNewPassword() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankNewPassword() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNewPasswordShorterThan8Characters() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("Pass123");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNewPasswordLongerThan100Characters() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNewPasswordWith8Characters() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("Pass1234");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNewPasswordWith100Characters() {
        UserPasswordUpdateRequestDto dto = new UserPasswordUpdateRequestDto();
        dto.setCurrentPassword("OldPassword123");
        dto.setNewPassword("A".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }
}