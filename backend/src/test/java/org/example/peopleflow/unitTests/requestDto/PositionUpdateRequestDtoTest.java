package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PositionUpdateRequestDtoTest {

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
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("Software Developer");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyTitle() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan100Characters() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTitleWith100Characters() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("A".repeat(100));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWhitespaceOnlyTitle() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("   ");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription("Software development position.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("Developer");
        dto.setDescription(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHaveFalseAsDefaultActiveValue() {
        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();

        assertFalse(dto.isActive());
    }
}