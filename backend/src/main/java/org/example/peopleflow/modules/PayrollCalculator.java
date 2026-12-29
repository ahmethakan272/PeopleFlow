 package org.example.peopleflow.modules;

import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.exception.BusinessRuleException;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Component
public class PayrollCalculator {

    private static final BigDecimal ZERO = BigDecimal.ZERO;

    // 2026 oranları
    private static final BigDecimal SGK_RATE =
            new BigDecimal("0.14");

    private static final BigDecimal UNEMPLOYMENT_RATE =
            new BigDecimal("0.01");

    private static final BigDecimal STAMP_TAX_RATE =
            new BigDecimal("0.00759");

    // 2026 brüt asgari ücret
    private static final BigDecimal MINIMUM_WAGE =
            new BigDecimal("33030.00");

    // 2026 aylık SGK üst sınırı
    private static final BigDecimal SGK_CEILING =
            new BigDecimal("297270.00");

    private static final BigDecimal MINIMUM_WAGE_TAX_BASE =
            MINIMUM_WAGE.multiply(
                    BigDecimal.ONE
                            .subtract(SGK_RATE)
                            .subtract(UNEMPLOYMENT_RATE)
            );

    /**
     * cumulativeTaxBaseBeforeMonth:
     * Önceki ayların kümülatif gelir vergisi matrahı.
     *
     * cumulativeMinimumWageTaxBaseBeforeMonth:
     * Önceki ayların asgari ücret vergi istisnası matrahı.
     */
    public PayrollCalculationResult calculate(
            Payroll payroll,
            BigDecimal cumulativeTaxBaseBeforeMonth,
            BigDecimal cumulativeMinimumWageTaxBaseBeforeMonth) {

        if (payroll == null) {
            throw new BusinessRuleException("Payroll is required");
        }

        cumulativeTaxBaseBeforeMonth = nonNegative(
                cumulativeTaxBaseBeforeMonth,
                "Cumulative tax base"
        );

        cumulativeMinimumWageTaxBaseBeforeMonth = nonNegative(
                cumulativeMinimumWageTaxBaseBeforeMonth,
                "Cumulative minimum wage tax base"
        );

        BigDecimal grossSalary = requireAmount(
                payroll.getGrossSalary(),
                "Gross salary"
        );

        BigDecimal bonus = nonNegative(
                payroll.getBonus(), "Bonus"
        );

        BigDecimal overtimePay = nonNegative(
                payroll.getOvertimePay(), "Overtime pay"
        );

        BigDecimal additionalPayment = nonNegative(
                payroll.getAdditionalPayment(),
                "Additional payment"
        );

        // Toplam brüt kazanç
        BigDecimal totalGross = grossSalary
                .add(bonus)
                .add(overtimePay)
                .add(additionalPayment);

        // SGK ve işsizlik primi
        BigDecimal sgkBase = totalGross.min(SGK_CEILING);

        BigDecimal sgkDeduction = calculatePercentage(
                sgkBase, SGK_RATE
        );

        BigDecimal unemploymentDeduction = calculatePercentage(
                sgkBase, UNEMPLOYMENT_RATE
        );

        // Gelir vergisi matrahı
        BigDecimal incomeTaxBase = totalGross
                .subtract(sgkDeduction)
                .subtract(unemploymentDeduction);

        // Kümülatif gelir vergisi
        BigDecimal currentCumulativeBase =
                cumulativeTaxBaseBeforeMonth.add(incomeTaxBase);

        BigDecimal taxBeforeMonth =
                calculateProgressiveTax(
                        cumulativeTaxBaseBeforeMonth
                );

        BigDecimal taxAfterMonth =
                calculateProgressiveTax(
                        currentCumulativeBase
                );

        BigDecimal incomeTaxBeforeExemption =
                taxAfterMonth.subtract(taxBeforeMonth);

        // Asgari ücret gelir vergisi istisnası
        BigDecimal currentMinimumWageBase =
                cumulativeMinimumWageTaxBaseBeforeMonth
                        .add(MINIMUM_WAGE_TAX_BASE);

        BigDecimal minimumTaxBeforeMonth =
                calculateProgressiveTax(
                        cumulativeMinimumWageTaxBaseBeforeMonth
                );

        BigDecimal minimumTaxAfterMonth =
                calculateProgressiveTax(
                        currentMinimumWageBase
                );

        BigDecimal incomeTaxExemption =
                minimumTaxAfterMonth.subtract(minimumTaxBeforeMonth);

        BigDecimal incomeTax = incomeTaxBeforeExemption
                .subtract(incomeTaxExemption)
                .max(ZERO)
                .setScale(2, RoundingMode.HALF_UP);

        // Damga vergisi
        BigDecimal stampTaxBeforeExemption =
                calculatePercentage(
                        totalGross, STAMP_TAX_RATE
                );

        BigDecimal stampTaxExemption =
                calculatePercentage(
                        MINIMUM_WAGE, STAMP_TAX_RATE
                );

        BigDecimal stampTax = stampTaxBeforeExemption
                .subtract(stampTaxExemption)
                .max(ZERO)
                .setScale(2, RoundingMode.HALF_UP);

        // Toplam kesinti
        BigDecimal totalDeduction = sgkDeduction
                .add(unemploymentDeduction)
                .add(incomeTax)
                .add(stampTax)
                .setScale(2, RoundingMode.HALF_UP);

        // Net maaş
        BigDecimal netSalary = totalGross
                .subtract(totalDeduction)
                .setScale(2, RoundingMode.HALF_UP);

        return new PayrollCalculationResult(
                totalGross,
                sgkBase,
                sgkDeduction,
                unemploymentDeduction,
                incomeTaxBase,
                incomeTax,
                stampTax,
                totalDeduction,
                netSalary,
                currentCumulativeBase,
                currentMinimumWageBase
        );
    }

    // Artan oranlı gelir vergisi
    private BigDecimal calculateProgressiveTax(
            BigDecimal taxBase) {

        BigDecimal tax = ZERO;

        BigDecimal[] limits = {
                new BigDecimal("190000"),
                new BigDecimal("400000"),
                new BigDecimal("1500000"),
                new BigDecimal("5300000")
        };

        BigDecimal[] rates = {
                new BigDecimal("0.15"),
                new BigDecimal("0.20"),
                new BigDecimal("0.27"),
                new BigDecimal("0.35"),
                new BigDecimal("0.40")
        };

        BigDecimal previousLimit = ZERO;

        for (int i = 0; i < limits.length; i++) {

            BigDecimal taxableAmount = taxBase
                    .min(limits[i])
                    .subtract(previousLimit)
                    .max(ZERO);

            tax = tax.add(
                    taxableAmount.multiply(rates[i])
            );

            previousLimit = limits[i];

            if (taxBase.compareTo(limits[i]) <= 0) {
                return tax.setScale(
                        2, RoundingMode.HALF_UP
                );
            }
        }

        BigDecimal remainingAmount =
                taxBase.subtract(previousLimit);

        tax = tax.add(
                remainingAmount.multiply(rates[4])
        );

        return tax.setScale(2, RoundingMode.HALF_UP);
    }

    private BigDecimal calculatePercentage(
            BigDecimal amount,
            BigDecimal rate) {

        return amount.multiply(rate)
                .setScale(2, RoundingMode.HALF_UP);
    }

    private BigDecimal requireAmount(
            BigDecimal value,
            String fieldName) {

        if (value == null) {
            throw new BusinessRuleException(
                    fieldName + " is required"
            );
        }

        if (value.compareTo(ZERO) < 0) {
            throw new BusinessRuleException(
                    fieldName + " cannot be negative"
            );
        }

        return value;
    }

    private BigDecimal nonNegative(
            BigDecimal value,
            String fieldName) {

        return requireAmount(
                value == null ? ZERO : value,
                fieldName
        );
    }

    // Hesaplama sonuçları
    public static class PayrollCalculationResult {

        private final BigDecimal totalGross;
        private final BigDecimal sgkBase;
        private final BigDecimal sgkDeduction;
        private final BigDecimal unemploymentDeduction;
        private final BigDecimal incomeTaxBase;
        private final BigDecimal incomeTax;
        private final BigDecimal stampTax;
        private final BigDecimal totalDeduction;
        private final BigDecimal netSalary;
        private final BigDecimal cumulativeTaxBase;
        private final BigDecimal cumulativeMinimumWageTaxBase;

        public PayrollCalculationResult(
                BigDecimal totalGross,
                BigDecimal sgkBase,
                BigDecimal sgkDeduction,
                BigDecimal unemploymentDeduction,
                BigDecimal incomeTaxBase,
                BigDecimal incomeTax,
                BigDecimal stampTax,
                BigDecimal totalDeduction,
                BigDecimal netSalary,
                BigDecimal cumulativeTaxBase,
                BigDecimal cumulativeMinimumWageTaxBase) {

            this.totalGross = totalGross;
            this.sgkBase = sgkBase;
            this.sgkDeduction = sgkDeduction;
            this.unemploymentDeduction = unemploymentDeduction;
            this.incomeTaxBase = incomeTaxBase;
            this.incomeTax = incomeTax;
            this.stampTax = stampTax;
            this.totalDeduction = totalDeduction;
            this.netSalary = netSalary;
            this.cumulativeTaxBase = cumulativeTaxBase;
            this.cumulativeMinimumWageTaxBase =
                    cumulativeMinimumWageTaxBase;
        }

        public BigDecimal getTotalGross() {
            return totalGross;
        }

        public BigDecimal getSgkBase() {
            return sgkBase;
        }

        public BigDecimal getSgkDeduction() {
            return sgkDeduction;
        }

        public BigDecimal getUnemploymentDeduction() {
            return unemploymentDeduction;
        }

        public BigDecimal getIncomeTaxBase() {
            return incomeTaxBase;
        }

        public BigDecimal getIncomeTax() {
            return incomeTax;
        }

        public BigDecimal getStampTax() {
            return stampTax;
        }

        public BigDecimal getTotalDeduction() {
            return totalDeduction;
        }

        public BigDecimal getNetSalary() {
            return netSalary;
        }

        public BigDecimal getCumulativeTaxBase() {
            return cumulativeTaxBase;
        }

        public BigDecimal getCumulativeMinimumWageTaxBase() {
            return cumulativeMinimumWageTaxBase;
        }
    }
}
