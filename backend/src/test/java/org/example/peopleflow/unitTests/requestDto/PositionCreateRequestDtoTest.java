package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PositionCreateRequestDtoTest {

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
    void shouldAcceptValidTitle() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("Software Developer");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankTitle() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan100Characters() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTitleWith100Characters() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("A".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription("Software development position.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptDefaultActiveValue() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();

        assertTrue(dto.isActive());
    }
}