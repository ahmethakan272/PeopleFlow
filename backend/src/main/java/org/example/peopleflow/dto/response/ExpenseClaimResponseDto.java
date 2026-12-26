 package org.example.peopleflow.dto.response;

import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class ExpenseClaimResponseDto {

    private Long id;
    private String title;
    private String description;
    private ExpenseCategory category;
    private BigDecimal amount;
    private String currency;
    private LocalDate expenseDate;
    private ExpenseStatus status;
    private String receiptUrl;
    private String rejectionReason;
    private LocalDateTime reviewedAt;

    private Long employeeId;
    private String employeeName;

    private Long reviewerId;
    private String reviewerName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ExpenseClaimResponseDto() {
    }

    public ExpenseClaimResponseDto(Long id, String title, String description,
                                   ExpenseCategory category, BigDecimal amount, String currency,
                                   LocalDate expenseDate, ExpenseStatus status, String receiptUrl,
                                   String rejectionReason, LocalDateTime reviewedAt,
                                   Long employeeId, String employeeName,
                                   Long reviewerId, String reviewerName,
                                   LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.amount = amount;
        this.currency = currency;
        this.expenseDate = expenseDate;
        this.status = status;
        this.receiptUrl = receiptUrl;
        this.rejectionReason = rejectionReason;
        this.reviewedAt = reviewedAt;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.reviewerId = reviewerId;
        this.reviewerName = reviewerName;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public ExpenseCategory getCategory() { return category; }
    public void setCategory(ExpenseCategory category) { this.category = category; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public LocalDate getExpenseDate() { return expenseDate; }
    public void setExpenseDate(LocalDate expenseDate) { this.expenseDate = expenseDate; }

    public ExpenseStatus getStatus() { return status; }
    public void setStatus(ExpenseStatus status) { this.status = status; }

    public String getReceiptUrl() { return receiptUrl; }
    public void setReceiptUrl(String receiptUrl) { this.receiptUrl = receiptUrl; }

    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }

    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }

    public Long getReviewerId() { return reviewerId; }
    public void setReviewerId(Long reviewerId) { this.reviewerId = reviewerId; }

    public String getReviewerName() { return reviewerName; }
    public void setReviewerName(String reviewerName) { this.reviewerName = reviewerName; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
