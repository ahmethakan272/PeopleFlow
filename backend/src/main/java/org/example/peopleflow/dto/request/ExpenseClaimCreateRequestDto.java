 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public class ExpenseClaimCreateRequestDto {

    @NotBlank(message = "Masraf başlığı boş olamaz")
    @Size(max = 150, message = "Masraf başlığı en fazla 150 karakter olabilir")
    private String title;

    @Size(max = 1000, message = "Açıklama en fazla 1000 karakter olabilir")
    private String description;

    @NotNull(message = "Masraf kategorisi boş olamaz")
    private ExpenseCategory category;

    @NotNull(message = "Masraf tutarı boş olamaz")
    @DecimalMin(value = "0.01", message = "Masraf tutarı sıfırdan büyük olmalıdır")
    @Digits(integer = 10, fraction = 2, message = "Masraf tutarı en fazla 10 tam ve 2 ondalık basamak içerebilir")
    private BigDecimal amount;

    @Size(max = 10, message = "Para birimi en fazla 10 karakter olabilir")
    private String currency = "TRY";

    @NotNull(message = "Masraf tarihi boş olamaz")
    private LocalDate expenseDate;

    private ExpenseStatus status = ExpenseStatus.PENDING;

    @Size(max = 500, message = "Fiş URL adresi en fazla 500 karakter olabilir")
    private String receiptUrl;

    @Positive(message = "Çalışan ID pozitif olmalıdır")
    @NotNull(message = "Çalışan seçilmelidir")
    private Long employeeId;

    @Positive(message = "İnceleyen çalışan ID pozitif olmalıdır")
    private Long reviewerId;

    public ExpenseClaimCreateRequestDto() {
    }

    public ExpenseClaimCreateRequestDto(String title, String description,
                                        ExpenseCategory category, BigDecimal amount, String currency,
                                        LocalDate expenseDate, ExpenseStatus status, String receiptUrl,
                                        Long employeeId, Long reviewerId) {
        this.title = title;
        this.description = description;
        this.category = category;
        this.amount = amount;
        this.currency = currency;
        this.expenseDate = expenseDate;
        this.status = status;
        this.receiptUrl = receiptUrl;
        this.employeeId = employeeId;
        this.reviewerId = reviewerId;
    }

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

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public Long getReviewerId() { return reviewerId; }
    public void setReviewerId(Long reviewerId) { this.reviewerId = reviewerId; }
}
