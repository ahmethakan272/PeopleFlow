package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollUpdateRequestDto {

    @NotNull(message = "Gross salary is required")
    @DecimalMin(value = "0.01", message = "Gross salary must be greater than zero")
    private BigDecimal grossSalary;

    @NotNull(message = "Bonus is required")
    @DecimalMin(value = "0.0", message = "Bonus cannot be negative")
    private BigDecimal bonus;

    @NotNull(message = "Overtime pay is required")
    @DecimalMin(value = "0.0", message = "Overtime pay cannot be negative")
    private BigDecimal overtimePay;

    @NotNull(message = "Additional payment is required")
    @DecimalMin(value = "0.0", message = "Additional payment cannot be negative")
    private BigDecimal additionalPayment;

    @NotNull(message = "Performance bonus is required")
    @DecimalMin(value = "0.0", message = "Performance bonus cannot be negative")
    private BigDecimal performanceBonus;

    @NotNull(message = "Social security deduction is required")
    @DecimalMin(value = "0.0", message = "Social security deduction cannot be negative")
    private BigDecimal socialSecurityDeduction;

    @NotNull(message = "Unemployment deduction is required")
    @DecimalMin(value = "0.0", message = "Unemployment deduction cannot be negative")
    private BigDecimal unemploymentDeduction;

    @NotNull(message = "Income tax is required")
    @DecimalMin(value = "0.0", message = "Income tax cannot be negative")
    private BigDecimal incomeTax;

    @NotNull(message = "Stamp tax is required")
    @DecimalMin(value = "0.0", message = "Stamp tax cannot be negative")
    private BigDecimal stampTax;

    @NotNull(message = "Payroll month is required")
    @Min(value = 1, message = "Payroll month must be between 1 and 12")
    @Max(value = 12, message = "Payroll month must be between 1 and 12")
    private Integer payrollMonth;

    @NotNull(message = "Payroll year is required")
    @Min(value = 2000, message = "Payroll year must be at least 2000")
    private Integer payrollYear;

    private LocalDate paymentDate;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    public PayrollUpdateRequestDto() {
    }

    public BigDecimal getGrossSalary() {
        return grossSalary;
    }

    public void setGrossSalary(BigDecimal grossSalary) {
        this.grossSalary = grossSalary;
    }

    public BigDecimal getBonus() {
        return bonus;
    }

    public void setBonus(BigDecimal bonus) {
        this.bonus = bonus;
    }

    public BigDecimal getOvertimePay() {
        return overtimePay;
    }

    public void setOvertimePay(BigDecimal overtimePay) {
        this.overtimePay = overtimePay;
    }

    public BigDecimal getAdditionalPayment() {
        return additionalPayment;
    }

    public void setAdditionalPayment(BigDecimal additionalPayment) {
        this.additionalPayment = additionalPayment;
    }

    public BigDecimal getPerformanceBonus() {
        return performanceBonus;
    }

    public void setPerformanceBonus(BigDecimal performanceBonus) {
        this.performanceBonus = performanceBonus;
    }

    public BigDecimal getSocialSecurityDeduction() {
        return socialSecurityDeduction;
    }

    public void setSocialSecurityDeduction(BigDecimal socialSecurityDeduction) {
        this.socialSecurityDeduction = socialSecurityDeduction;
    }

    public BigDecimal getUnemploymentDeduction() {
        return unemploymentDeduction;
    }

    public void setUnemploymentDeduction(BigDecimal unemploymentDeduction) {
        this.unemploymentDeduction = unemploymentDeduction;
    }

    public BigDecimal getIncomeTax() {
        return incomeTax;
    }

    public void setIncomeTax(BigDecimal incomeTax) {
        this.incomeTax = incomeTax;
    }

    public BigDecimal getStampTax() {
        return stampTax;
    }

    public void setStampTax(BigDecimal stampTax) {
        this.stampTax = stampTax;
    }

    public Integer getPayrollMonth() {
        return payrollMonth;
    }

    public void setPayrollMonth(Integer payrollMonth) {
        this.payrollMonth = payrollMonth;
    }

    public Integer getPayrollYear() {
        return payrollYear;
    }

    public void setPayrollYear(Integer payrollYear) {
        this.payrollYear = payrollYear;
    }

    public LocalDate getPaymentDate() {
        return paymentDate;
    }

    public void setPaymentDate(LocalDate paymentDate) {
        this.paymentDate = paymentDate;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
