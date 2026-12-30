package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.mapper.PerformanceEvaluationMapper;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PerformanceEvaluationMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        Employee employee = new Employee();
        employee.setId(1L);

        Employee evaluator = new Employee();
        evaluator.setId(2L);

        PerformanceEvaluationCreateRequestDto dto =
                new PerformanceEvaluationCreateRequestDto();

        dto.setEvaluationPeriod(EvaluationPeriod.values()[0]);
        dto.setEvaluationDate(LocalDate.of(2026, 12, 20));

        dto.setProductivityScore(8);
        dto.setWorkQualityScore(9);
        dto.setTeamworkScore(7);
        dto.setCommunicationScore(8);
        dto.setResponsibilityScore(9);
        dto.setProblemSolvingScore(8);
        dto.setDisciplineScore(7);

        dto.setComment("Başarılı çalışma");
        dto.setStrengths("Takım çalışması");
        dto.setAreasForImprovement("Zaman yönetimi");

        dto.setPeriodStartDate(LocalDate.of(2026, 1, 1));
        dto.setPeriodEndDate(LocalDate.of(2026, 12, 31));

        PerformanceEvaluation evaluation =
                PerformanceEvaluationMapper.toEntity(dto, employee, evaluator);

        assertEquals(dto.getEvaluationPeriod(), evaluation.getEvaluationPeriod());
        assertEquals(dto.getEvaluationDate(), evaluation.getEvaluationDate());

        assertEquals(8, evaluation.getProductivityScore());
        assertEquals(9, evaluation.getWorkQualityScore());
        assertEquals(7, evaluation.getTeamworkScore());
        assertEquals(8, evaluation.getCommunicationScore());
        assertEquals(9, evaluation.getResponsibilityScore());
        assertEquals(8, evaluation.getProblemSolvingScore());
        assertEquals(7, evaluation.getDisciplineScore());

        assertEquals("Başarılı çalışma", evaluation.getComment());
        assertEquals("Takım çalışması", evaluation.getStrengths());
        assertEquals("Zaman yönetimi", evaluation.getAreasForImprovement());

        assertEquals(LocalDate.of(2026, 1, 1), evaluation.getPeriodStartDate());
        assertEquals(LocalDate.of(2026, 12, 31), evaluation.getPeriodEndDate());

        assertEquals(employee, evaluation.getEmployee());
        assertEquals(evaluator, evaluation.getEvaluator());
    }

    @Test
    void shouldUpdateExistingEntity() {
        PerformanceEvaluation evaluation = new PerformanceEvaluation();

        PerformanceEvaluationUpdateRequestDto dto =
                new PerformanceEvaluationUpdateRequestDto();

        dto.setEvaluationPeriod(EvaluationPeriod.values()[0]);
        dto.setEvaluationDate(LocalDate.of(2026, 12, 25));

        dto.setProductivityScore(10);
        dto.setWorkQualityScore(9);
        dto.setTeamworkScore(8);
        dto.setCommunicationScore(9);
        dto.setResponsibilityScore(10);
        dto.setProblemSolvingScore(8);
        dto.setDisciplineScore(9);

        dto.setComment("Güncellenmiş değerlendirme");
        dto.setStrengths("Liderlik");
        dto.setAreasForImprovement("İletişim");

        dto.setPeriodStartDate(LocalDate.of(2026, 6, 1));
        dto.setPeriodEndDate(LocalDate.of(2026, 12, 25));

        PerformanceEvaluationMapper.updateEntity(dto, evaluation);

        assertEquals(dto.getEvaluationPeriod(), evaluation.getEvaluationPeriod());
        assertEquals(dto.getEvaluationDate(), evaluation.getEvaluationDate());

        assertEquals(10, evaluation.getProductivityScore());
        assertEquals(9, evaluation.getWorkQualityScore());
        assertEquals(8, evaluation.getTeamworkScore());
        assertEquals(9, evaluation.getCommunicationScore());
        assertEquals(10, evaluation.getResponsibilityScore());
        assertEquals(8, evaluation.getProblemSolvingScore());
        assertEquals(9, evaluation.getDisciplineScore());

        assertEquals("Güncellenmiş değerlendirme", evaluation.getComment());
        assertEquals("Liderlik", evaluation.getStrengths());
        assertEquals("İletişim", evaluation.getAreasForImprovement());

        assertEquals(LocalDate.of(2026, 6, 1), evaluation.getPeriodStartDate());
        assertEquals(LocalDate.of(2026, 12, 25), evaluation.getPeriodEndDate());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setEmployeeNumber("EMP001");

        Employee evaluator = new Employee();
        evaluator.setId(2L);
        evaluator.setFirstName("Mehmet");
        evaluator.setLastName("Demir");
        evaluator.setEmployeeNumber("EMP002");

        PerformanceEvaluation evaluation = new PerformanceEvaluation();

        evaluation.setId(10L);
        evaluation.setEvaluationPeriod(EvaluationPeriod.values()[0]);
        evaluation.setEvaluationDate(LocalDate.of(2026, 12, 20));

        evaluation.setProductivityScore(8);
        evaluation.setWorkQualityScore(9);
        evaluation.setTeamworkScore(7);
        evaluation.setCommunicationScore(8);
        evaluation.setResponsibilityScore(9);
        evaluation.setProblemSolvingScore(8);
        evaluation.setDisciplineScore(7);

        evaluation.setAverageScore(new BigDecimal("8.00"));

        evaluation.setComment("Başarılı çalışma");
        evaluation.setStrengths("Takım çalışması");
        evaluation.setAreasForImprovement("Zaman yönetimi");

        evaluation.setPeriodStartDate(LocalDate.of(2026, 1, 1));
        evaluation.setPeriodEndDate(LocalDate.of(2026, 12, 31));

        evaluation.setEmployee(employee);
        evaluation.setEvaluator(evaluator);

        PerformanceEvaluationResponseDto dto =
                PerformanceEvaluationMapper.toResponseDto(evaluation);

        assertEquals(10L, dto.getId());
        assertEquals(evaluation.getEvaluationPeriod(), dto.getEvaluationPeriod());
        assertEquals(evaluation.getEvaluationDate(), dto.getEvaluationDate());

        assertEquals(8, dto.getProductivityScore());
        assertEquals(9, dto.getWorkQualityScore());
        assertEquals(7, dto.getTeamworkScore());
        assertEquals(8, dto.getCommunicationScore());
        assertEquals(9, dto.getResponsibilityScore());
        assertEquals(8, dto.getProblemSolvingScore());
        assertEquals(7, dto.getDisciplineScore());

        assertEquals(new BigDecimal("8.00"), dto.getAverageScore());

        assertEquals("Başarılı çalışma", dto.getComment());
        assertEquals("Takım çalışması", dto.getStrengths());
        assertEquals("Zaman yönetimi", dto.getAreasForImprovement());

        assertEquals(LocalDate.of(2026, 1, 1), dto.getPeriodStartDate());
        assertEquals(LocalDate.of(2026, 12, 31), dto.getPeriodEndDate());

        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ahmet Yılmaz", dto.getEmployeeName());
        assertEquals("EMP001", dto.getEmployeeNumber());

        assertEquals(2L, dto.getEvaluatorId());
        assertEquals("Mehmet Demir", dto.getEvaluatorName());
        assertEquals("EMP002", dto.getEvaluatorNumber());
    }
}