
package org.example.peopleflow.modules;

import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Component
public class PayrollCalculator {

    private static final BigDecimal SGK_RATE =
            new BigDecimal("0.14");

    private static final BigDecimal UNEMPLOYMENT_RATE =
            new BigDecimal("0.01");

    public BigDecimal calculate(BigDecimal grossSalary) {

        BigDecimal sgkDeduction = grossSalary
                .multiply(SGK_RATE);

        BigDecimal unemploymentDeduction = grossSalary
                .multiply(UNEMPLOYMENT_RATE);

        return grossSalary
                .subtract(sgkDeduction)
                .subtract(unemploymentDeduction)
                .setScale(2, RoundingMode.HALF_UP);
    }
}
