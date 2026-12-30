package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.enums.PayrollStatus;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PayrollUpdateRequestDtoTest {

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
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullGrossSalary() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroGrossSalary() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(BigDecimal.ZERO);
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeGrossSalary() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("-100.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidBonus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("1000.00"));
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullBonus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeBonus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("-1.00"));
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroBonus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidOvertimePay() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(new BigDecimal("500.00"));
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullOvertimePay() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeOvertimePay() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(new BigDecimal("-1.00"));
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroOvertimePay() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAdditionalPayment() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(new BigDecimal("750.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAdditionalPayment() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeAdditionalPayment() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(new BigDecimal("-1.00"));
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptZeroAdditionalPayment() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPayrollMonth() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(6);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPayrollMonth() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPayrollMonthBelowOne() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(0);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectPayrollMonthAboveTwelve() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(13);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptPayrollMonthBoundaries() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(1);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());

        dto.setPayrollMonth(12);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPayrollYear() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPayrollYear() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroPayrollYear() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(0);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativePayrollYear() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(-2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidPaymentDate() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullPaymentDate() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setStatus(PayrollStatus.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);
        dto.setDescription("Aralık ayı maaş ödemesi");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan500Characters() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullDescription() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());
        dto.setStatus(PayrollStatus.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        PayrollUpdateRequestDto dto = new PayrollUpdateRequestDto();
        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(BigDecimal.ZERO);
        dto.setOvertimePay(BigDecimal.ZERO);
        dto.setAdditionalPayment(BigDecimal.ZERO);
        dto.setPayrollMonth(12);
        dto.setPayrollYear(2026);
        dto.setPaymentDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }
}