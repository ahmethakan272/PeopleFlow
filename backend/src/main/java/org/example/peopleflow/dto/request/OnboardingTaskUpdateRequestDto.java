 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class OnboardingTaskUpdateRequestDto {

    @NotNull(message = "Görev başlığı boş olamaz")
    @Size(min = 1, max = 150, message = "Görev başlığı 1-150 karakter arasında olmalıdır")
    private String title;

    @Size(max = 1000, message = "Açıklama en fazla 1000 karakter olabilir")
    private String description;

    @NotNull(message = "Görev türü boş olamaz")
    private OnboardingTaskType type;

    @NotNull(message = "Görev durumu boş olamaz")
    private OnboardingTaskStatus status;

    @NotNull(message = "Son tarih boş olamaz")
    private LocalDate dueDate;

    private LocalDate completedDate;

    @NotNull(message = "Çalışan ID boş olamaz")
    @Positive(message = "Çalışan ID pozitif olmalıdır")
    private Long employeeId;

    @Positive(message = "Atayan çalışan ID pozitif olmalıdır")
    private Long assignedById;

    public OnboardingTaskUpdateRequestDto() {
    }

    public OnboardingTaskUpdateRequestDto(
            String title,
            String description,
            OnboardingTaskType type,
            OnboardingTaskStatus status,
            LocalDate dueDate,
            LocalDate completedDate,
            Long employeeId,
            Long assignedById) {
        this.title = title;
        this.description = description;
        this.type = type;
        this.status = status;
        this.dueDate = dueDate;
        this.completedDate = completedDate;
        this.employeeId = employeeId;
        this.assignedById = assignedById;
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

    public Long getAssignedById() {
        return assignedById;
    }

    public void setAssignedById(Long assignedById) {
        this.assignedById = assignedById;
    }
}
