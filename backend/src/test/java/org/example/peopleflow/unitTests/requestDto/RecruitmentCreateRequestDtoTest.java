package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.enums.RecruitmentStatus;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class RecruitmentCreateRequestDtoTest {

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
    void shouldAcceptValidCandidateFirstName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCandidateFirstName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankCandidateFirstName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName(" ");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCandidateFirstNameLongerThan100Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("A".repeat(101));
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCandidateLastName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCandidateLastName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankCandidateLastName() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName(" ");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCandidateLastNameLongerThan100Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("A".repeat(101));
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmail() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankEmail() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail(" ");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("invalid-email");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan150Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("a".repeat(140) + "@test.com");
        dto.setApplicationDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPhoneNumber() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPhoneNumber("05551234567");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPhoneNumberLongerThan20Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPhoneNumber("1".repeat(21));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPhoneNumber() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPhoneNumber(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAppliedPosition() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setAppliedPosition("Software Developer");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAppliedPositionLongerThan100Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setAppliedPosition("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAppliedPosition() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setAppliedPosition(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidApplicationDate() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullApplicationDate() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidNotes() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setNotes("Aday teknik görüşmeye davet edildi.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNotesLongerThan1000Characters() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setNotes("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullNotes() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setNotes(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositivePositionId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPositionId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPositionId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPositionId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativePositionId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPositionId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPositionId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setPositionId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositiveReviewerId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setReviewerId(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroReviewerId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setReviewerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeReviewerId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setReviewerId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullReviewerId() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setReviewerId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHaveAppliedAsDefaultStatus() {
        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();

        assertEquals(RecruitmentStatus.APPLIED, dto.getStatus());
    }
}