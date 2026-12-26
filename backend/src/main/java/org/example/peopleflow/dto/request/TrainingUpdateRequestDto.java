 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.TrainingStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class TrainingUpdateRequestDto {

    @NotNull(message = "Eğitim başlığı boş olamaz")
    @Size(min = 1, max = 150, message = "Eğitim başlığı 1-150 karakter arasında olmalıdır")
    private String title;

    @Size(max = 1000, message = "Açıklama en fazla 1000 karakter olabilir")
    private String description;

    @Size(max = 150, message = "Eğitmen adı en fazla 150 karakter olabilir")
    private String instructor;

    @Size(max = 150, message = "Sağlayıcı adı en fazla 150 karakter olabilir")
    private String provider;

    private LocalDate startDate;

    private LocalDate endDate;

    @PositiveOrZero(message = "Eğitim süresi sıfır veya pozitif olmalıdır")
    private Integer durationHours;

    @NotNull(message = "Eğitim durumu boş olamaz")
    private TrainingStatus status;

    @Positive(message = "Çalışan ID pozitif olmalıdır")
    private Long employeeId;

    @Size(max = 500, message = "Sertifika bilgisi en fazla 500 karakter olabilir")
    private String certificate;

    public TrainingUpdateRequestDto() {
    }

    public TrainingUpdateRequestDto(
            String title,
            String description,
            String instructor,
            String provider,
            LocalDate startDate,
            LocalDate endDate,
            Integer durationHours,
            TrainingStatus status,
            Long employeeId,
            String certificate) {
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.provider = provider;
        this.startDate = startDate;
        this.endDate = endDate;
        this.durationHours = durationHours;
        this.status = status;
        this.employeeId = employeeId;
        this.certificate = certificate;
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

    public String getCertificate() {
        return certificate;
    }

    public void setCertificate(String certificate) {
        this.certificate = certificate;
    }
}
