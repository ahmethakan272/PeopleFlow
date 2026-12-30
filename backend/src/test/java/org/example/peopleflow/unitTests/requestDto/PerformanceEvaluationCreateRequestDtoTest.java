package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.enums.EvaluationPeriod;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PerformanceEvaluationCreateRequestDtoTest {

    private static ValidatorFactory factory;
    private static Validator validator;
    private PerformanceEvaluationCreateRequestDto dto;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @BeforeEach
    void prepareDto() {
        dto = createValidDto();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    private PerformanceEvaluationCreateRequestDto createValidDto() {
        PerformanceEvaluationCreateRequestDto dto = new PerformanceEvaluationCreateRequestDto();
        dto.setEvaluationPeriod(EvaluationPeriod.values()[0]);
        dto.setEvaluationDate(LocalDate.now());
        dto.setProductivityScore(8);
        dto.setWorkQualityScore(8);
        dto.setTeamworkScore(8);
        dto.setCommunicationScore(8);
        dto.setResponsibilityScore(8);
        dto.setProblemSolvingScore(8);
        dto.setDisciplineScore(8);
        dto.setPeriodStartDate(LocalDate.now().minusMonths(1));
        dto.setPeriodEndDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setEvaluatorId(2L);
        return dto;
    }

    @Test
    void shouldAcceptValidEvaluationPeriod() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEvaluationPeriod() {

        dto.setEvaluationPeriod(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEvaluationDate() {

        dto.setEvaluationDate(LocalDate.now());

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEvaluationDate() {

        dto.setEvaluationDate(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectFutureEvaluationDate() {

        dto.setEvaluationDate(LocalDate.now().plusDays(1));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidProductivityScore() {

        dto.setProductivityScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullProductivityScore() {

        dto.setProductivityScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProductivityScoreBelowOne() {

        dto.setProductivityScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProductivityScoreAboveTen() {

        dto.setProductivityScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptProductivityScoreBoundaries() {

        dto.setProductivityScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setProductivityScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidWorkQualityScore() {

        dto.setWorkQualityScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullWorkQualityScore() {

        dto.setWorkQualityScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectWorkQualityScoreBelowOne() {

        dto.setWorkQualityScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectWorkQualityScoreAboveTen() {

        dto.setWorkQualityScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptWorkQualityScoreBoundaries() {

        dto.setWorkQualityScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setWorkQualityScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidTeamworkScore() {

        dto.setTeamworkScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTeamworkScore() {

        dto.setTeamworkScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTeamworkScoreBelowOne() {

        dto.setTeamworkScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTeamworkScoreAboveTen() {

        dto.setTeamworkScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptTeamworkScoreBoundaries() {

        dto.setTeamworkScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setTeamworkScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCommunicationScore() {

        dto.setCommunicationScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCommunicationScore() {

        dto.setCommunicationScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCommunicationScoreBelowOne() {

        dto.setCommunicationScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCommunicationScoreAboveTen() {

        dto.setCommunicationScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptCommunicationScoreBoundaries() {

        dto.setCommunicationScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setCommunicationScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidResponsibilityScore() {

        dto.setResponsibilityScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullResponsibilityScore() {

        dto.setResponsibilityScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectResponsibilityScoreBelowOne() {

        dto.setResponsibilityScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectResponsibilityScoreAboveTen() {

        dto.setResponsibilityScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptResponsibilityScoreBoundaries() {

        dto.setResponsibilityScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setResponsibilityScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidProblemSolvingScore() {

        dto.setProblemSolvingScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullProblemSolvingScore() {

        dto.setProblemSolvingScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProblemSolvingScoreBelowOne() {

        dto.setProblemSolvingScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectProblemSolvingScoreAboveTen() {

        dto.setProblemSolvingScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptProblemSolvingScoreBoundaries() {

        dto.setProblemSolvingScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setProblemSolvingScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDisciplineScore() {

        dto.setDisciplineScore(8);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullDisciplineScore() {

        dto.setDisciplineScore(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDisciplineScoreBelowOne() {

        dto.setDisciplineScore(0);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDisciplineScoreAboveTen() {

        dto.setDisciplineScore(11);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptDisciplineScoreBoundaries() {

        dto.setDisciplineScore(1);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setDisciplineScore(10);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidComment() {

        dto.setComment("Başarılı bir performans.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCommentLongerThan500Characters() {

        dto.setComment("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullComment() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStrengths() {

        dto.setStrengths("Takım çalışması ve iletişim.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectStrengthsLongerThan1000Characters() {

        dto.setStrengths("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullStrengths() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAreasForImprovement() {

        dto.setAreasForImprovement("Zaman yönetimi geliştirilebilir.");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAreasForImprovementLongerThan1000Characters() {

        dto.setAreasForImprovement("A".repeat(1001));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAreasForImprovement() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPeriodStartDate() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPeriodStartDate() {

        dto.setPeriodStartDate(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPeriodEndDate() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPeriodEndDate() {

        dto.setPeriodEndDate(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {

        dto.setEmployeeId(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {

        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {

        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEvaluatorId() {


        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEvaluatorId() {

        dto.setEvaluatorId(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEvaluatorId() {

        dto.setEvaluatorId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEvaluatorId() {

        dto.setEvaluatorId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }
}