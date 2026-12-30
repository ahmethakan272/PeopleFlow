package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.EmployeeStatus;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class EmployeeCreateRequestDtoTest {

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
    void shouldAcceptValidFirstName() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankFirstName() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName(" ");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectFirstNameLongerThan50Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("A".repeat(51));
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankLastName() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName(" ");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLastNameLongerThan50Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("A".repeat(51));
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidNationalId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidNationalId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("1234567890");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankNationalId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId(" ");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeNumber() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmployeeNumber() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber(" ");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmployeeNumberLongerThan20Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("A".repeat(21));
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("invalid-email");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmail() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail(" ");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan100Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("a".repeat(64) + "@" + "b".repeat(32) + ".com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPhoneNumber() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankPhoneNumber() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber(" ");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPhoneNumberLongerThan20Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("1".repeat(21));
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidHireDate() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullHireDate() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectFutureHireDate() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now().plusDays(1));
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAddress() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankAddress() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress(" ");
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAddressLongerThan250Characters() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("A".repeat(251));
        dto.setGender(Gender.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidGender() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullGender() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPositionId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setPositionId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPositionId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setPositionId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPositionId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDepartmentId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setDepartmentId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroDepartmentId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setDepartmentId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDepartmentId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidUserId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroUserId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setUserId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullUserId() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldSetDefaultStatusToActive() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();

        assertEquals(EmployeeStatus.ACTIVE, dto.getStatus());
    }
}