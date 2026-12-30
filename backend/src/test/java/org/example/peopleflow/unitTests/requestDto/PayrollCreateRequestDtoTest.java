package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PayrollCreateRequestDtoTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    @Test
    void shouldAcceptValidGrossSalary() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullGrossSalary() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroGrossSalary() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("0.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeGrossSalary() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("-100.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidBonus() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("1000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeBonus() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("-1.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullBonus() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroBonus() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidOvertimePay() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setOvertimePay(new BigDecimal("500.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeOvertimePay() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setOvertimePay(new BigDecimal("-1.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullOvertimePay() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroOvertimePay() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAdditionalPayment() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setAdditionalPayment(new BigDecimal("750.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeAdditionalPayment() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setAdditionalPayment(new BigDecimal("-1.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullAdditionalPayment() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroAdditionalPayment() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPayrollMonth() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(6);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPayrollMonth() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPayrollMonthBelowOne() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(0);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPayrollMonthAboveTwelve() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(13);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPayrollMonthBoundaries() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(1);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setPayrollMonth(12);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPayrollYear() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPayrollYear() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPayrollYear() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(0);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativePayrollYear() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(-2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPaymentDate() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPaymentDate() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setDescription("Aralık ayı maaş ödemesi");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        PayrollCreateRequestDto dto = new PayrollCreateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }
}