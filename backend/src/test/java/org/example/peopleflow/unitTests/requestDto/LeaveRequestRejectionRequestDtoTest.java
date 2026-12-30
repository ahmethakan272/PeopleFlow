package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.LeaveRequestRejectionRequestDto;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class LeaveRequestRejectionRequestDtoTest {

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
    void shouldAcceptValidRejectionReason() {
        LeaveRequestRejectionRequestDto dto = new LeaveRequestRejectionRequestDto();
        dto.setRejectionReason("Insufficient leave balance");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullRejectionReason() {
        LeaveRequestRejectionRequestDto dto = new LeaveRequestRejectionRequestDto();
        dto.setRejectionReason(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankRejectionReason() {
        LeaveRequestRejectionRequestDto dto = new LeaveRequestRejectionRequestDto();
        dto.setRejectionReason("   ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectRejectionReasonLongerThan500Characters() {
        LeaveRequestRejectionRequestDto dto = new LeaveRequestRejectionRequestDto();
        dto.setRejectionReason("a".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }
}