package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.enums.LeaveType;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LeaveRequestCreateRequestDtoTest {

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
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullLeaveType() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(null);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStartDate() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStartDate() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(null);
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEndDate() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEndDate() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(null);
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReason() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullReason() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason(null);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankReason() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("   ");
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectReasonLongerThan500Characters() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("a".repeat(501));
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();
        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.now());
        dto.setEndDate(LocalDate.now());
        dto.setReason("Annual leave");
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }
}