package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.mapper.PayrollMapper;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PayrollMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        Employee employee = new Employee();
        employee.setId(1L);

        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("2000.00"));
        dto.setOvertimePay(null);
        dto.setAdditionalPayment(null);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.of(2026, 12, 30));
        dto.setDescription("Aralık maaşı");

        Payroll payroll = PayrollMapper.toEntity(dto, employee);

        assertEquals(new BigDecimal("30000.00"), payroll.getGrossSalary());
        assertEquals(new BigDecimal("2000.00"), payroll.getBonus());
        assertEquals(BigDecimal.ZERO, payroll.getOvertimePay());
        assertEquals(BigDecimal.ZERO, payroll.getAdditionalPayment());
        assertEquals(12, payroll.getPayrollMonth());
        assertEquals(2026, payroll.getPayrollYear());
        assertEquals(LocalDate.of(2026, 12, 30), payroll.getPaymentDate());
        assertEquals("Aralık maaşı", payroll.getDescription());
        assertEquals(employee, payroll.getEmployee());
        assertEquals(PayrollStatus.PENDING, payroll.getStatus());
    }

    @Test
    void shouldUpdateExistingEntity() {
        Payroll payroll = new Payroll();

        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("40000.00"));
        dto.setBonus(new BigDecimal("3000.00"));
        dto.setOvertimePay(new BigDecimal("1000.00"));
        dto.setAdditionalPayment(new BigDecimal("500.00"));
        dto.setPayrollMonth(11);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.of(2026, 11, 30));
        dto.setDescription("Güncel maaş");
        dto.setStatus(PayrollStatus.values()[0]);

        PayrollMapper.updateEntity(dto, payroll);

        assertEquals(new BigDecimal("40000.00"), payroll.getGrossSalary());
        assertEquals(new BigDecimal("3000.00"), payroll.getBonus());
        assertEquals(new BigDecimal("1000.00"), payroll.getOvertimePay());
        assertEquals(new BigDecimal("500.00"), payroll.getAdditionalPayment());
        assertEquals(11, payroll.getPayrollMonth());
        assertEquals(2026, payroll.getPayrollYear());
        assertEquals(LocalDate.of(2026, 11, 30), payroll.getPaymentDate());
        assertEquals("Güncel maaş", payroll.getDescription());
        assertEquals(PayrollStatus.values()[0], payroll.getStatus());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setEmployeeNumber("EMP001");

        Payroll payroll = new Payroll();
        payroll.setId(10L);
        payroll.setGrossSalary(new BigDecimal("30000.00"));
        payroll.setBonus(new BigDecimal("2000.00"));
        payroll.setOvertimePay(new BigDecimal("1000.00"));
        payroll.setAdditionalPayment(new BigDecimal("500.00"));
        payroll.setPayrollMonth(12);
        payroll.setPayrollYear(2026);
        payroll.setPaymentDate(LocalDate.of(2026, 12, 30));
        payroll.setStatus(PayrollStatus.PENDING);
        payroll.setDescription("Aralık maaşı");
        payroll.setEmployee(employee);

        PayrollResponseDto dto = PayrollMapper.toResponseDto(payroll);

        assertEquals(10L, dto.getId());
        assertEquals(new BigDecimal("30000.00"), dto.getGrossSalary());
        assertEquals(new BigDecimal("2000.00"), dto.getBonus());
        assertEquals(new BigDecimal("1000.00"), dto.getOvertimePay());
        assertEquals(new BigDecimal("500.00"), dto.getAdditionalPayment());
        assertEquals(12, dto.getPayrollMonth());
        assertEquals(2026, dto.getPayrollYear());
        assertEquals(LocalDate.of(2026, 12, 30), dto.getPaymentDate());
        assertEquals(PayrollStatus.PENDING, dto.getStatus());
        assertEquals("Aralık maaşı", dto.getDescription());
        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ahmet Yılmaz", dto.getEmployeeName());
        assertEquals("EMP001", dto.getEmployeeNumber());
    }
}