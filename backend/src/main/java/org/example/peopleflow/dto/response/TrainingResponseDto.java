package org.example.peopleflow.dto.response;

import org.example.peopleflow.enums.TrainingStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class TrainingResponseDto {

    private Long id;
    private String title;
    private String description;
    private String instructor;
    private String provider;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer durationHours;
    private TrainingStatus status;
    private Long employeeId;
    private String employeeName;
    private String certificate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public TrainingResponseDto() {
    }

    public TrainingResponseDto(
            Long id,
            String title,
            String description,
            String instructor,
            String provider,
            LocalDate startDate,
            LocalDate endDate,
            Integer durationHours,
            TrainingStatus status,
            Long employeeId,
            String employeeName,
            String certificate,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.provider = provider;
        this.startDate = startDate;
        this.endDate = endDate;
        this.durationHours = durationHours;
        this.status = status;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.certificate = certificate;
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

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Integer getDurationHours() {
        return durationHours;
    }

    public void setDurationHours(Integer durationHours) {
        this.durationHours = durationHours;
    }

    public TrainingStatus getStatus() {
        return status;
    }

    public void setStatus(TrainingStatus status) {
        this.status = status;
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

    public String getCertificate() {
        return certificate;
    }

    public void setCertificate(String certificate) {
        this.certificate = certificate;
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
