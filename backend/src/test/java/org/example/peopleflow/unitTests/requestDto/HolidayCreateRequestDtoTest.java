package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class HolidayCreateRequestDtoTest {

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
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Cumhuriyet Bayramı");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullName() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName(null);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankName() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("   ");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNameLongerThan150Characters() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("a".repeat(151));
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStartDate() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStartDate() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(null);
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEndDate() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEndDate() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setDescription("Resmi bayram tatili");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setDescription("a".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHaveOfficialHolidayTrueByDefault() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();

        assertTrue(dto.isOfficialHoliday());
    }

    @Test
    void shouldHaveActiveTrueByDefault() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();

        assertTrue(dto.isActive());
    }
}