package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.EvaluationPeriod;

import java.time.LocalDate;

public class PerformanceEvaluationCreateRequestDto {

    private EvaluationPeriod evaluationPeriod;
    private LocalDate evaluationDate;

    private Integer productivityScore;
    private Integer workQualityScore;
    private Integer teamworkScore;
    private Integer communicationScore;
    private Integer responsibilityScore;
    private Integer problemSolvingScore;
    private Integer disciplineScore;

    private String comment;
    private String strengths;
    private String areasForImprovement;

    private LocalDate periodStartDate;
    private LocalDate periodEndDate;

    private Long employeeId;
    private Long evaluatorId;

    public EvaluationPeriod getEvaluationPeriod() {
        return evaluationPeriod;
    }

    public void setEvaluationPeriod(EvaluationPeriod evaluationPeriod) {
        this.evaluationPeriod = evaluationPeriod;
    }

    public LocalDate getEvaluationDate() {
        return evaluationDate;
    }

    public void setEvaluationDate(LocalDate evaluationDate) {
        this.evaluationDate = evaluationDate;
    }

    public Integer getProductivityScore() {
        return productivityScore;
    }

    public void setProductivityScore(Integer productivityScore) {
        this.productivityScore = productivityScore;
    }

    public Integer getWorkQualityScore() {
        return workQualityScore;
    }

    public void setWorkQualityScore(Integer workQualityScore) {
        this.workQualityScore = workQualityScore;
    }

    public Integer getTeamworkScore() {
        return teamworkScore;
    }

    public void setTeamworkScore(Integer teamworkScore) {
        this.teamworkScore = teamworkScore;
    }

    public Integer getCommunicationScore() {
        return communicationScore;
    }

    public void setCommunicationScore(Integer communicationScore) {
        this.communicationScore = communicationScore;
    }

    public Integer getResponsibilityScore() {
        return responsibilityScore;
    }

    public void setResponsibilityScore(Integer responsibilityScore) {
        this.responsibilityScore = responsibilityScore;
    }

    public Integer getProblemSolvingScore() {
        return problemSolvingScore;
    }

    public void setProblemSolvingScore(Integer problemSolvingScore) {
        this.problemSolvingScore = problemSolvingScore;
    }

    public Integer getDisciplineScore() {
        return disciplineScore;
    }

    public void setDisciplineScore(Integer disciplineScore) {
        this.disciplineScore = disciplineScore;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getStrengths() {
        return strengths;
    }

    public void setStrengths(String strengths) {
        this.strengths = strengths;
    }

    public String getAreasForImprovement() {
        return areasForImprovement;
    }

    public void setAreasForImprovement(String areasForImprovement) {
        this.areasForImprovement = areasForImprovement;
    }

    public LocalDate getPeriodStartDate() {
        return periodStartDate;
    }

    public void setPeriodStartDate(LocalDate periodStartDate) {
        this.periodStartDate = periodStartDate;
    }

    public LocalDate getPeriodEndDate() {
        return periodEndDate;
    }

    public void setPeriodEndDate(LocalDate periodEndDate) {
        this.periodEndDate = periodEndDate;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public Long getEvaluatorId() {
        return evaluatorId;
    }

    public void setEvaluatorId(Long evaluatorId) {
        this.evaluatorId = evaluatorId;
    }
}
