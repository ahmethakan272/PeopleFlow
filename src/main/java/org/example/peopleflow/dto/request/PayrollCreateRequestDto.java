package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollCreateRequestDto {

    @NotNull(message = "Gross salary is required")
    @DecimalMin(value = "0.01", message = "Gross salary must be greater than zero")
    private BigDecimal grossSalary;

    @DecimalMin(value = "0.0", message = "Bonus cannot be negative")
    private BigDecimal bonus;

    @DecimalMin(value = "0.0", message = "Overtime pay cannot be negative")
    private BigDecimal overtimePay;

    @DecimalMin(value = "0.0", message = "Additional payment cannot be negative")
    private BigDecimal additionalPayment;

    @DecimalMin(value = "0.0", message = "Performance bonus cannot be negative")
    private BigDecimal performanceBonus;

    @DecimalMin(value = "0.0", message = "Social security deduction cannot be negative")
    private BigDecimal socialSecurityDeduction;

    @DecimalMin(value = "0.0", message = "Unemployment deduction cannot be negative")
    private BigDecimal unemploymentDeduction;

    @DecimalMin(value = "0.0", message = "Income tax cannot be negative")
    private BigDecimal incomeTax;

    @DecimalMin(value = "0.0", message = "Stamp tax cannot be negative")
    private BigDecimal stampTax;

    @NotNull(message = "Payroll month is required")
    @Min(value = 1, message = "Payroll month must be between 1 and 12")
    @Max(value = 12, message = "Payroll month must be between 1 and 12")
    private Integer payrollMonth;

    @NotNull(message = "Payroll year is required")
    @Positive(message = "Payroll year must be positive")
    private Integer payrollYear;

    private LocalDate paymentDate;
    private String description;

    @NotNull(message = "Employee ID is required")
    @Positive(message = "Employee ID must be positive")
    private Long employeeId;

    public PayrollCreateRequestDto() {
    }

    // Getter ve Setter metotların mevcut dosyandaki gibi kalacak.
}
