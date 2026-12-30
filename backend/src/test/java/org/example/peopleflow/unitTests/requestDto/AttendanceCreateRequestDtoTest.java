package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.enums.AttendanceStatus;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class AttendanceCreateRequestDtoTest {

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

    // Work date validation
    @Test
    void shouldAcceptValidWorkDate() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullWorkDate() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Break duration validation
    @Test
    void shouldAcceptValidBreakDuration() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setBreakDurationMinutes(30);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeBreakDuration() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setBreakDurationMinutes(-1);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Overtime minutes validation
    @Test
    void shouldAcceptValidOvertimeMinutes() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setOvertimeMinutes(60);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeOvertimeMinutes() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setOvertimeMinutes(-1);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Total work minutes validation
    @Test
    void shouldAcceptValidTotalWorkMinutes() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setTotalWorkMinutes(480);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeTotalWorkMinutes() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setTotalWorkMinutes(-1);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Employee ID validation
    @Test
    void shouldAcceptValidEmployeeId() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();
        dto.setWorkDate(LocalDate.now());
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Default values
    @Test
    void shouldSetDefaultBreakDurationToZero() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();

        assertEquals(0, dto.getBreakDurationMinutes());
    }

    @Test
    void shouldSetDefaultOvertimeMinutesToZero() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();

        assertEquals(0, dto.getOvertimeMinutes());
    }

    @Test
    void shouldSetDefaultTotalWorkMinutesToZero() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();

        assertEquals(0, dto.getTotalWorkMinutes());
    }

    @Test
    void shouldSetDefaultStatusToPresent() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();

        assertEquals(AttendanceStatus.PRESENT, dto.getStatus());
    }
}