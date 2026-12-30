package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.enums.TrainingStatus;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class TrainingCreateRequestDtoTest {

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
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankTitle() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle(" ");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTitleWith150Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("A".repeat(150));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription("Java programming fundamentals.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidInstructor() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor("Ahmet Yılmaz");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInstructorLongerThan150Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullInstructor() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidProvider() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider("Tech Academy");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProviderLongerThan150Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullProvider() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDurationHours() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(20);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroDurationHours() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(0);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeDurationHours() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(-1);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDurationHours() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositiveEmployeeId() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullEmployeeId() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCertificate() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate("Java Completion Certificate");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCertificateLongerThan500Characters() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullCertificate() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldHavePlannedAsDefaultStatus() {
        TrainingCreateRequestDto dto = new TrainingCreateRequestDto();

        assertEquals(TrainingStatus.PLANNED, dto.getStatus());
    }
}