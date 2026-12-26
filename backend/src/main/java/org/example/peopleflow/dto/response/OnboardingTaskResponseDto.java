 package org.example.peopleflow.dto.response;

import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class OnboardingTaskResponseDto {

    private Long id;
    private String title;
    private String description;
    private OnboardingTaskType type;
    private OnboardingTaskStatus status;
    private LocalDate dueDate;
    private LocalDate completedDate;
    private Long employeeId;
    private String employeeName;
    private Long assignedById;
    private String assignedByName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public OnboardingTaskResponseDto() {
    }

    public OnboardingTaskResponseDto(
            Long id,
            String title,
            String description,
            OnboardingTaskType type,
            OnboardingTaskStatus status,
            LocalDate dueDate,
            LocalDate completedDate,
            Long employeeId,
            String employeeName,
            Long assignedById,
            String assignedByName,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.type = type;
        this.status = status;
        this.dueDate = dueDate;
        this.completedDate = completedDate;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.assignedById = assignedById;
        this.assignedByName = assignedByName;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public OnboardingTaskType getType() {
        return type;
    }

    public void setType(OnboardingTaskType type) {
        this.type = type;
    }

    public OnboardingTaskStatus getStatus() {
        return status;
    }

    public void setStatus(OnboardingTaskStatus status) {
        this.status = status;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public LocalDate getCompletedDate() {
        return completedDate;
    }

    public void setCompletedDate(LocalDate completedDate) {
        this.completedDate = completedDate;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public Long getAssignedById() {
        return assignedById;
    }

    public void setAssignedById(Long assignedById) {
        this.assignedById = assignedById;
    }

    public String getAssignedByName() {
        return assignedByName;
    }

    public void setAssignedByName(String assignedByName) {
        this.assignedByName = assignedByName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
