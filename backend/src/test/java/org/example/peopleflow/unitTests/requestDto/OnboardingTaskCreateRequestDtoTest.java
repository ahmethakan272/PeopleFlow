package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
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

class OnboardingTaskCreateRequestDtoTest {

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
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankTitle() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle(" ");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("A".repeat(151));
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setDescription("Eğitim sürecinin tamamlanması");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setDescription("A".repeat(1001));
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidType() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullType() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDueDate() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullDueDate() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAssignedById() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroAssignedById() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeAssignedById() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setAssignedById(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAssignedById() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();
        dto.setTitle("İşe giriş eğitimi");
        dto.setType(OnboardingTaskType.values()[0]);
        dto.setDueDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHavePendingAsDefaultStatus() {
        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto();

        assertEquals(OnboardingTaskStatus.PENDING, dto.getStatus());
    }
}