package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class DepartmentUpdateRequestDtoTest {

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
    void shouldAcceptValidName() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullName() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankName() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNameLongerThan100Characters() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");
        dto.setDescription("Responsible for employee management.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidManagerId() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroManagerId() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeManagerId() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullManagerId() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();
        dto.setName("Human Resources");

        assertTrue(validator.validate(dto).isEmpty());
    }
}