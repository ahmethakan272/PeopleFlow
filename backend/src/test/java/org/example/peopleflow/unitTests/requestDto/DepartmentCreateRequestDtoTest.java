package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class DepartmentCreateRequestDtoTest {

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
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullName() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankName() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNameLongerThan100Characters() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");
        dto.setDescription("Responsible for employee management.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidManagerId() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroManagerId() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeManagerId() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");
        dto.setManagerId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullManagerId() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();
        dto.setName("Human Resources");

        assertTrue(validator.validate(dto).isEmpty());
    }
}