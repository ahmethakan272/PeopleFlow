
package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Payroll;

public class PayrollMapper {

    private PayrollMapper() {
    }

    // CREATE DTO -> ENTITY
    public static Payroll toEntity(
            PayrollCreateRequestDto dto,
            Employee employee) {

        Payroll payroll = new Payroll();

        payroll.setGrossSalary(dto.getGrossSalary());
        payroll.setBonus(dto.getBonus());
        payroll.setOvertimePay(dto.getOvertimePay());
        payroll.setAdditionalPayment(dto.getAdditionalPayment());
        payroll.setPerformanceBonus(dto.getPerformanceBonus());

        payroll.setSocialSecurityDeduction(
                dto.getSocialSecurityDeduction());

        payroll.setUnemploymentDeduction(
                dto.getUnemploymentDeduction());

        payroll.setIncomeTax(dto.getIncomeTax());
        payroll.setStampTax(dto.getStampTax());

        payroll.setPayrollMonth(dto.getPayrollMonth());
        payroll.setPayrollYear(dto.getPayrollYear());
        payroll.setPaymentDate(dto.getPaymentDate());
        payroll.setDescription(dto.getDescription());

        payroll.setEmployee(employee);

        // totalIncome, totalDeduction ve netSalary
        // Service katmanında hesaplanacak.

        // status Entity içerisindeki varsayılan PENDING değerini korur.

        return payroll;
    }

    // UPDATE DTO -> ENTITY
    public static void updateEntity(
            PayrollUpdateRequestDto dto,
            Payroll payroll) {

        payroll.setGrossSalary(dto.getGrossSalary());
        payroll.setBonus(dto.getBonus());
        payroll.setOvertimePay(dto.getOvertimePay());
        payroll.setAdditionalPayment(dto.getAdditionalPayment());
        payroll.setPerformanceBonus(dto.getPerformanceBonus());

        payroll.setSocialSecurityDeduction(
                dto.getSocialSecurityDeduction());

        payroll.setUnemploymentDeduction(
                dto.getUnemploymentDeduction());

        payroll.setIncomeTax(dto.getIncomeTax());
        payroll.setStampTax(dto.getStampTax());

        payroll.setPayrollMonth(dto.getPayrollMonth());
        payroll.setPayrollYear(dto.getPayrollYear());
        payroll.setPaymentDate(dto.getPaymentDate());
        payroll.setDescription(dto.getDescription());
    }

    // ENTITY -> RESPONSE DTO
    public static PayrollResponseDto toResponseDto(Payroll payroll) {

        PayrollResponseDto dto = new PayrollResponseDto();

        dto.setId(payroll.getId());

        dto.setGrossSalary(payroll.getGrossSalary());
        dto.setBonus(payroll.getBonus());
        dto.setOvertimePay(payroll.getOvertimePay());
        dto.setAdditionalPayment(payroll.getAdditionalPayment());
        dto.setPerformanceBonus(payroll.getPerformanceBonus());

        dto.setSocialSecurityDeduction(
                payroll.getSocialSecurityDeduction());

        dto.setUnemploymentDeduction(
                payroll.getUnemploymentDeduction());

        dto.setIncomeTax(payroll.getIncomeTax());
        dto.setStampTax(payroll.getStampTax());

        dto.setTotalIncome(payroll.getTotalIncome());
        dto.setTotalDeduction(payroll.getTotalDeduction());
        dto.setNetSalary(payroll.getNetSalary());

        dto.setPayrollMonth(payroll.getPayrollMonth());
        dto.setPayrollYear(payroll.getPayrollYear());

        dto.setPaymentDate(payroll.getPaymentDate());
        dto.setStatus(payroll.getStatus());
        dto.setDescription(payroll.getDescription());

        dto.setCreatedAt(payroll.getCreatedAt());
        dto.setUpdatedAt(payroll.getUpdatedAt());

        Employee employee = payroll.getEmployee();

        if (employee != null) {
            dto.setEmployeeId(employee.getId());

            dto.setEmployeeName(
                    employee.getFirstName() + " " +
                            employee.getLastName()
            );

            dto.setEmployeeNumber(employee.getEmployeeNumber());
        }

        return dto;
    }
}
