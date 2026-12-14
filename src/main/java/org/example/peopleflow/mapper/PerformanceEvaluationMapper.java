package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.PerformanceEvaluation;

public class PerformanceEvaluationMapper {

    private PerformanceEvaluationMapper() {
    }

    // Create DTO -> Entity
    public static PerformanceEvaluation toEntity(
            PerformanceEvaluationCreateRequestDto dto,
            Employee employee,
            Employee evaluator
    ) {
        PerformanceEvaluation evaluation = new PerformanceEvaluation();

        evaluation.setEvaluationPeriod(dto.getEvaluationPeriod());
        evaluation.setEvaluationDate(dto.getEvaluationDate());

        evaluation.setProductivityScore(dto.getProductivityScore());
        evaluation.setWorkQualityScore(dto.getWorkQualityScore());
        evaluation.setTeamworkScore(dto.getTeamworkScore());
        evaluation.setCommunicationScore(dto.getCommunicationScore());
        evaluation.setResponsibilityScore(dto.getResponsibilityScore());
        evaluation.setProblemSolvingScore(dto.getProblemSolvingScore());
        evaluation.setDisciplineScore(dto.getDisciplineScore());

        evaluation.setComment(dto.getComment());
        evaluation.setStrengths(dto.getStrengths());
        evaluation.setAreasForImprovement(dto.getAreasForImprovement());

        evaluation.setPeriodStartDate(dto.getPeriodStartDate());
        evaluation.setPeriodEndDate(dto.getPeriodEndDate());

        evaluation.setEmployee(employee);
        evaluation.setEvaluator(evaluator);

        return evaluation;
    }

    // Update DTO -> Existing Entity
    public static void updateEntity(
            PerformanceEvaluationUpdateRequestDto dto,
            PerformanceEvaluation evaluation
    ) {
        evaluation.setEvaluationPeriod(dto.getEvaluationPeriod());
        evaluation.setEvaluationDate(dto.getEvaluationDate());

        evaluation.setProductivityScore(dto.getProductivityScore());
        evaluation.setWorkQualityScore(dto.getWorkQualityScore());
        evaluation.setTeamworkScore(dto.getTeamworkScore());
        evaluation.setCommunicationScore(dto.getCommunicationScore());
        evaluation.setResponsibilityScore(dto.getResponsibilityScore());
        evaluation.setProblemSolvingScore(dto.getProblemSolvingScore());
        evaluation.setDisciplineScore(dto.getDisciplineScore());

        evaluation.setComment(dto.getComment());
        evaluation.setStrengths(dto.getStrengths());
        evaluation.setAreasForImprovement(dto.getAreasForImprovement());

        evaluation.setPeriodStartDate(dto.getPeriodStartDate());
        evaluation.setPeriodEndDate(dto.getPeriodEndDate());
    }

    // Entity -> Response DTO
    public static PerformanceEvaluationResponseDto toResponseDto(
            PerformanceEvaluation evaluation
    ) {
        PerformanceEvaluationResponseDto dto =
                new PerformanceEvaluationResponseDto();

        dto.setId(evaluation.getId());

        dto.setEvaluationPeriod(evaluation.getEvaluationPeriod());
        dto.setEvaluationDate(evaluation.getEvaluationDate());

        dto.setProductivityScore(evaluation.getProductivityScore());
        dto.setWorkQualityScore(evaluation.getWorkQualityScore());
        dto.setTeamworkScore(evaluation.getTeamworkScore());
        dto.setCommunicationScore(evaluation.getCommunicationScore());
        dto.setResponsibilityScore(evaluation.getResponsibilityScore());
        dto.setProblemSolvingScore(evaluation.getProblemSolvingScore());
        dto.setDisciplineScore(evaluation.getDisciplineScore());

        dto.setAverageScore(evaluation.getAverageScore());

        dto.setComment(evaluation.getComment());
        dto.setStrengths(evaluation.getStrengths());
        dto.setAreasForImprovement(evaluation.getAreasForImprovement());

        dto.setPeriodStartDate(evaluation.getPeriodStartDate());
        dto.setPeriodEndDate(evaluation.getPeriodEndDate());

        Employee employee = evaluation.getEmployee();

        if (employee != null) {
            dto.setEmployeeId(employee.getId());
            dto.setEmployeeName(
                    employee.getFirstName() + " " + employee.getLastName()
            );
            dto.setEmployeeNumber(employee.getEmployeeNumber());
        }

        Employee evaluator = evaluation.getEvaluator();

        if (evaluator != null) {
            dto.setEvaluatorId(evaluator.getId());
            dto.setEvaluatorName(
                    evaluator.getFirstName() + " " + evaluator.getLastName()
            );
            dto.setEvaluatorNumber(evaluator.getEmployeeNumber());
        }

        dto.setCreatedAt(evaluation.getCreatedAt());
        dto.setUpdatedAt(evaluation.getUpdatedAt());

        return dto;
    }
}
