package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.enums.LeaveType;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LeaveRequestUpdateRequestDtoTest {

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
    void shouldAcceptValidLeaveType() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullLeaveType() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(null);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStartDate() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStartDate() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(null);
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEndDate() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEndDate() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(null);
        dto.setReason("Annual leave");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReason() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullReason() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankReason() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectReasonLongerThan500Characters() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("a".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }
}