package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.EvaluationPeriod;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class PerformanceEvaluationCreateRequestDto {

    @NotNull(message = "Evaluation period is required")
    private EvaluationPeriod evaluationPeriod;

    @NotNull(message = "Evaluation date is required")
    private LocalDate evaluationDate;

    @NotNull(message = "Productivity score is required")
    @Min(value = 1, message = "Productivity score must be between 1 and 10")
    @Max(value = 10, message = "Productivity score must be between 1 and 10")
    private Integer productivityScore;

    @NotNull(message = "Work quality score is required")
    @Min(value = 1, message = "Work quality score must be between 1 and 10")
    @Max(value = 10, message = "Work quality score must be between 1 and 10")
    private Integer workQualityScore;

    @NotNull(message = "Teamwork score is required")
    @Min(value = 1, message = "Teamwork score must be between 1 and 10")
    @Max(value = 10, message = "Teamwork score must be between 1 and 10")
    private Integer teamworkScore;

    @NotNull(message = "Communication score is required")
    @Min(value = 1, message = "Communication score must be between 1 and 10")
    @Max(value = 10, message = "Communication score must be between 1 and 10")
    private Integer communicationScore;

    @NotNull(message = "Responsibility score is required")
    @Min(value = 1, message = "Responsibility score must be between 1 and 10")
    @Max(value = 10, message = "Responsibility score must be between 1 and 10")
    private Integer responsibilityScore;

    @NotNull(message = "Problem solving score is required")
    @Min(value = 1, message = "Problem solving score must be between 1 and 10")
    @Max(value = 10, message = "Problem solving score must be between 1 and 10")
    private Integer problemSolvingScore;

    @NotNull(message = "Discipline score is required")
    @Min(value = 1, message = "Discipline score must be between 1 and 10")
    @Max(value = 10, message = "Discipline score must be between 1 and 10")
    private Integer disciplineScore;

    @Size(max = 500, message = "Comment cannot exceed 500 characters")
    private String comment;

    @Size(max = 1000, message = "Strengths cannot exceed 1000 characters")
    private String strengths;

    @Size(max = 1000, message = "Areas for improvement cannot exceed 1000 characters")
    private String areasForImprovement;

    @NotNull(message = "Period start date is required")
    private LocalDate periodStartDate;

    @NotNull(message = "Period end date is required")
    private LocalDate periodEndDate;

    @NotNull(message = "Employee ID is required")
    @Positive(message = "Employee ID must be positive")
    private Long employeeId;

    @NotNull(message = "Evaluator ID is required")
    @Positive(message = "Evaluator ID must be positive")
    private Long evaluatorId;

    // Getter ve Setter metotlarını mevcut dosyandaki gibi koru.
}
