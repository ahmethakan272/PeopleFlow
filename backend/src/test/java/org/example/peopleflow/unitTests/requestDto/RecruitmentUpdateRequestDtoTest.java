package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.enums.RecruitmentStatus;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class RecruitmentUpdateRequestDtoTest {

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
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCandidateFirstName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyCandidateFirstName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCandidateFirstNameLongerThan100Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("A".repeat(101));
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWhitespaceOnlyCandidateFirstName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("   ");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCandidateLastName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCandidateLastName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyCandidateLastName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCandidateLastNameLongerThan100Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("A".repeat(101));
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWhitespaceOnlyCandidateLastName() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("   ");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmail() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmail() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmail() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("invalid-email");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmailLongerThan150Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("a".repeat(140) + "@test.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPhoneNumber() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPhoneNumber(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPhoneNumber() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPhoneNumber("05551234567");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPhoneNumberLongerThan20Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPhoneNumber("1".repeat(21));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAppliedPosition() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setAppliedPosition(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAppliedPosition() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setAppliedPosition("Software Developer");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAppliedPositionLongerThan100Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setAppliedPosition("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidApplicationDate() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullApplicationDate() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullNotes() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setNotes(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidNotes() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setNotes("Aday teknik görüşmeye davet edildi.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNotesLongerThan1000Characters() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setNotes("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositivePositionId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPositionId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPositionId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPositionId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativePositionId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPositionId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullPositionId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setPositionId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositiveReviewerId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setReviewerId(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroReviewerId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setReviewerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeReviewerId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setReviewerId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullReviewerId() {
        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setApplicationDate(LocalDate.now());
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setReviewerId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }
}