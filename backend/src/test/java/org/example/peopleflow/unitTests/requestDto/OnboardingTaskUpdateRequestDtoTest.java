package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class OnboardingTaskUpdateRequestDtoTest {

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
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyTitle() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("A".repeat(151));
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWhitespaceOnlyTitle() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("   ");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setDescription("Eğitim sürecinin tamamlanması");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setDescription("A".repeat(1001));
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidType() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullType() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDueDate() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullDueDate() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAssignedById() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroAssignedById() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeAssignedById() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAssignedById() {
        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setStatus(OnboardingTaskStatus.PENDING);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }
}