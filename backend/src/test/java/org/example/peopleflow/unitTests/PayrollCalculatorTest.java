package org.example.peopleflow.unitTests;

import org.example.peopleflow.modules.PayrollCalculator;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PayrollCalculatorTest {

    private final PayrollCalculator calculator = new PayrollCalculator();

    @Test
    void shouldCalculateNetSalary() {
        BigDecimal grossSalary = new BigDecimal("30000");

        BigDecimal result = calculator.calculate(grossSalary);

        assertEquals(new BigDecimal("25500.00"), result);
    }

    @Test
    void shouldRoundResultToTwoDecimalPlaces() {
        BigDecimal grossSalary = new BigDecimal("1000.05");

        BigDecimal result = calculator.calculate(grossSalary);

        assertEquals(new BigDecimal("850.04"), result);
    }

    @Test
    void shouldReturnZeroWhenGrossSalaryIsZero() {
        BigDecimal grossSalary = BigDecimal.ZERO;

        BigDecimal result = calculator.calculate(grossSalary);

        assertEquals(new BigDecimal("0.00"), result);
    }
}