package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.enums.AttendanceStatus;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class AttendanceUpdateRequestDtoTest {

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
    void shouldAcceptValidWorkDate() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullWorkDate() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidBreakDuration() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setBreakDurationMinutes(30);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeBreakDuration() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setBreakDurationMinutes(-1);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidOvertimeMinutes() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setOvertimeMinutes(60);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeOvertimeMinutes() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setOvertimeMinutes(-1);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidTotalWorkMinutes() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setTotalWorkMinutes(480);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeTotalWorkMinutes() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setTotalWorkMinutes(-1);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldSetDefaultBreakDurationToZero() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();

        assertEquals(0, dto.getBreakDurationMinutes());
    }

    @Test
    void shouldSetDefaultOvertimeMinutesToZero() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();

        assertEquals(0, dto.getOvertimeMinutes());
    }

    @Test
    void shouldSetDefaultTotalWorkMinutesToZero() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();

        assertEquals(0, dto.getTotalWorkMinutes());
    }
}