package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class HolidayUpdateRequestDtoTest {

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
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Cumhuriyet Bayramı");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullName() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName(null);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyName() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNameLongerThan150Characters() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("a".repeat(151));
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStartDate() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStartDate() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(null);
        dto.setEndDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEndDate() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEndDate() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setDescription("Resmi bayram tatili");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();
        dto.setName("Resmi Tatil");
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setDescription("a".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHaveOfficialHolidayFalseByDefault() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();

        assertFalse(dto.isOfficialHoliday());
    }

    @Test
    void shouldHaveActiveFalseByDefault() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();

        assertFalse(dto.isActive());
    }
}