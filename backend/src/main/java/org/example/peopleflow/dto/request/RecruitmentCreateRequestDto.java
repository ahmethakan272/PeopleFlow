package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.RecruitmentStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class RecruitmentCreateRequestDto {

    @NotBlank(message = "Aday adı boş olamaz")
    @Size(max = 100, message = "Aday adı en fazla 100 karakter olabilir")
    private String candidateFirstName;

    @NotBlank(message = "Aday soyadı boş olamaz")
    @Size(max = 100, message = "Aday soyadı en fazla 100 karakter olabilir")
    private String candidateLastName;

    @NotBlank(message = "E-posta adresi boş olamaz")
    @Email(message = "Geçerli bir e-posta adresi giriniz")
    @Size(max = 150, message = "E-posta adresi en fazla 150 karakter olabilir")
    private String email;

    @Size(max = 20, message = "Telefon numarası en fazla 20 karakter olabilir")
    private String phoneNumber;

    @Size(max = 100, message = "Başvurulan pozisyon en fazla 100 karakter olabilir")
    private String appliedPosition;

    @NotNull(message = "Başvuru tarihi boş olamaz")
    private LocalDate applicationDate;

    private LocalDate interviewDate;

    private RecruitmentStatus status = RecruitmentStatus.APPLIED;

    @Size(max = 1000, message = "Notlar en fazla 1000 karakter olabilir")
    private String notes;

    @Positive(message = "Pozisyon ID pozitif olmalıdır")
    private Long positionId;

    @Positive(message = "Değerlendiren çalışan ID pozitif olmalıdır")
    private Long reviewerId;

    public RecruitmentCreateRequestDto() {
    }

    public RecruitmentCreateRequestDto(
            String candidateFirstName,
            String candidateLastName,
            String email,
            String phoneNumber,
            String appliedPosition,
            LocalDate applicationDate,
            LocalDate interviewDate,
            RecruitmentStatus status,
            String notes,
            Long positionId,
            Long reviewerId) {
        this.candidateFirstName = candidateFirstName;
        this.candidateLastName = candidateLastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.appliedPosition = appliedPosition;
        this.applicationDate = applicationDate;
        this.interviewDate = interviewDate;
        this.status = status;
        this.notes = notes;
        this.positionId = positionId;
        this.reviewerId = reviewerId;
    }

    public String getCandidateFirstName() {
        return candidateFirstName;
    }

    public void setCandidateFirstName(String candidateFirstName) {
        this.candidateFirstName = candidateFirstName;
    }

    public String getCandidateLastName() {
        return candidateLastName;
    }

    public void setCandidateLastName(String candidateLastName) {
        this.candidateLastName = candidateLastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getAppliedPosition() {
        return appliedPosition;
    }

    public void setAppliedPosition(String appliedPosition) {
        this.appliedPosition = appliedPosition;
    }

    public LocalDate getApplicationDate() {
        return applicationDate;
    }

    public void setApplicationDate(LocalDate applicationDate) {
        this.applicationDate = applicationDate;
    }

    public LocalDate getInterviewDate() {
        return interviewDate;
    }

    public void setInterviewDate(LocalDate interviewDate) {
        this.interviewDate = interviewDate;
    }

    public RecruitmentStatus getStatus() {
        return status;
    }

    public void setStatus(RecruitmentStatus status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Long getPositionId() {
        return positionId;
    }

    public void setPositionId(Long positionId) {
        this.positionId = positionId;
    }

    public Long getReviewerId() {
        return reviewerId;
    }

    public void setReviewerId(Long reviewerId) {
        this.reviewerId = reviewerId;
    }
}
