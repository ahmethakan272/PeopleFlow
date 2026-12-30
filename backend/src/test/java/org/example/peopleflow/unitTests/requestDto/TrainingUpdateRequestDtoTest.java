package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.enums.TrainingStatus;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class TrainingUpdateRequestDtoTest {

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
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyTitle() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("");

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTitleWith150Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("A".repeat(150));

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWhitespaceOnlyTitle() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("   ");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription("Java programming fundamentals.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDescription(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidInstructor() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor("Ahmet Yılmaz");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInstructorLongerThan150Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullInstructor() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setInstructor(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidProvider() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider("Tech Academy");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProviderLongerThan150Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider("A".repeat(151));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullProvider() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setProvider(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDurationHours() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(20);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroDurationHours() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(0);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeDurationHours() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(-1);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDurationHours() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setDurationHours(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setStatus(TrainingStatus.PLANNED);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setStatus(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPositiveEmployeeId() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullEmployeeId() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setEmployeeId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCertificate() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate("Java Completion Certificate");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCertificateLongerThan500Characters() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullCertificate() {
        TrainingUpdateRequestDto dto = new TrainingUpdateRequestDto();
        dto.setTitle("Java Programming");
        dto.setCertificate(null);

        assertTrue(validator.validate(dto).isEmpty());
    }
}