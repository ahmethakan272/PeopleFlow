
package org.example.peopleflow.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollCreateRequestDto {

    private BigDecimal grossSalary;
    private BigDecimal bonus;
    private BigDecimal overtimePay;
    private BigDecimal additionalPayment;
    private BigDecimal performanceBonus;

    private BigDecimal socialSecurityDeduction;
    private BigDecimal unemploymentDeduction;
    private BigDecimal incomeTax;
    private BigDecimal stampTax;

    private Integer payrollMonth;
    private Integer payrollYear;

    private LocalDate paymentDate;
    private String description;

    private Long employeeId;

    public PayrollCreateRequestDto() {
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

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }
}
