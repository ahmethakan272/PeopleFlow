package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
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

class EmployeeUpdateRequestDtoTest {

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
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankFirstName() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName(" ");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectFirstNameLongerThan50Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("A".repeat(51));
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankLastName() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName(" ");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLastNameLongerThan50Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("A".repeat(51));
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidNationalId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidNationalId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("1234567890");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankNationalId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId(" ");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeNumber() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmployeeNumber() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber(" ");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmployeeNumberLongerThan20Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("A".repeat(21));
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("invalid-email");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmail() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail(" ");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan100Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("a".repeat(64) + "@" + "b".repeat(32) + ".com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPhoneNumber() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankPhoneNumber() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber(" ");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPhoneNumberLongerThan20Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("1".repeat(21));
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidHireDate() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullHireDate() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectFutureHireDate() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now().plusDays(1));
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAddress() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankAddress() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress(" ");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAddressLongerThan250Characters() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("A".repeat(251));
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidGender() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullGender() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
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
    void shouldAcceptValidPositionId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setPositionId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPositionId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setPositionId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPositionId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDepartmentId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setDepartmentId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroDepartmentId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setDepartmentId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDepartmentId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidUserId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setUserId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroUserId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);
        dto.setUserId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullUserId() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("john@example.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.now());
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        assertTrue(validator.validate(dto).isEmpty());
    }
}