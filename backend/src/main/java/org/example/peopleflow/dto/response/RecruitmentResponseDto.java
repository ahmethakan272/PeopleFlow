 package org.example.peopleflow.dto.response;

import org.example.peopleflow.enums.RecruitmentStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class RecruitmentResponseDto {

    private Long id;
    private String candidateFirstName;
    private String candidateLastName;
    private String email;
    private String phoneNumber;
    private String appliedPosition;
    private LocalDate applicationDate;
    private LocalDate interviewDate;
    private RecruitmentStatus status;
    private String notes;
    private Long positionId;
    private String positionTitle;
    private Long reviewerId;
    private String reviewerName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public RecruitmentResponseDto() {
    }

    public RecruitmentResponseDto(
            Long id,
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
            String positionTitle,
            Long reviewerId,
            String reviewerName,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {
        this.id = id;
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
        this.positionTitle = positionTitle;
        this.reviewerId = reviewerId;
        this.reviewerName = reviewerName;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getPositionTitle() {
        return positionTitle;
    }

    public void setPositionTitle(String positionTitle) {
        this.positionTitle = positionTitle;
    }

    public Long getReviewerId() {
        return reviewerId;
    }

    public void setReviewerId(Long reviewerId) {
        this.reviewerId = reviewerId;
    }

    public String getReviewerName() {
        return reviewerName;
    }

    public void setReviewerName(String reviewerName) {
        this.reviewerName = reviewerName;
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
