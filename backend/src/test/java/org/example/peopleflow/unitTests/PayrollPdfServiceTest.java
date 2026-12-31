package org.example.peopleflow.unitTests;

import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.enums.PayrollStatus;

import com.lowagie.text.pdf.PdfReader;
import java.io.IOException;

import org.example.peopleflow.service.PayrollPdfService;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class PayrollPdfServiceTest {

    private final PayrollPdfService payrollPdfService =
            new PayrollPdfService();

    // DTO HELPER

    private PayrollResponseDto createPayrollDto() {
        PayrollResponseDto payroll = new PayrollResponseDto();

        payroll.setId(1L);
        payroll.setGrossSalary(new BigDecimal("30000.00"));
        payroll.setBonus(new BigDecimal("2000.00"));
        payroll.setOvertimePay(new BigDecimal("1000.00"));
        payroll.setAdditionalPayment(new BigDecimal("500.00"));

        payroll.setPayrollMonth(6);
        payroll.setPayrollYear(2025);
        payroll.setPaymentDate(LocalDate.of(2025, 6, 30));

        payroll.setStatus(PayrollStatus.PAID);
        payroll.setDescription("June 2025 payroll");

        payroll.setEmployeeId(1L);
        payroll.setEmployeeName("Ahmet Yılmaz");
        payroll.setEmployeeNumber("EMP-001");

        return payroll;
    }

    // GENERATE PDF

    @Test
    void generatePayrollPdf_shouldGeneratePdf() {
        PayrollResponseDto payroll = createPayrollDto();

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        assertNotNull(result);
        assertTrue(result.length > 0);
    }

    @Test
    void generatePayrollPdf_shouldReturnValidPdfHeader() {
        PayrollResponseDto payroll = createPayrollDto();

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        String header = new String(result, 0, 4);

        assertEquals("%PDF", header);
    }

    @Test
    void generatePayrollPdf_shouldThrowWhenPayrollIsNull() {
        assertThrows(
                IllegalArgumentException.class,
                () -> payrollPdfService.generatePayrollPdf(null)
        );
    }

    @Test
    void generatePayrollPdf_shouldGeneratePdfWithoutDescription() {
        PayrollResponseDto payroll = createPayrollDto();
        payroll.setDescription(null);

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        assertNotNull(result);
        assertTrue(result.length > 0);
    }

    @Test
    void generatePayrollPdf_shouldGeneratePdfWithBlankDescription() {
        PayrollResponseDto payroll = createPayrollDto();
        payroll.setDescription("   ");

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        assertNotNull(result);
        assertTrue(result.length > 0);
    }

    @Test
    void generatePayrollPdf_shouldHandleNullAmounts() {
        PayrollResponseDto payroll = createPayrollDto();

        payroll.setGrossSalary(null);
        payroll.setBonus(null);
        payroll.setOvertimePay(null);
        payroll.setAdditionalPayment(null);

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        assertNotNull(result);
        assertTrue(result.length > 0);
    }

    @Test
    void generatePayrollPdf_shouldHandleNullEmployeeInformation() {
        PayrollResponseDto payroll = createPayrollDto();

        payroll.setEmployeeName(null);
        payroll.setEmployeeNumber(null);
        payroll.setEmployeeId(null);

        byte[] result =
                payrollPdfService.generatePayrollPdf(payroll);

        assertNotNull(result);
        assertTrue(result.length > 0);
    }

    @Test
    void generatePayrollPdf_shouldCreateReadablePdfFile() throws IOException {
        PayrollResponseDto payroll = createPayrollDto();

        byte[] result = payrollPdfService.generatePayrollPdf(payroll);

        PdfReader reader = new PdfReader(result);

        assertTrue(reader.getNumberOfPages() > 0);

        reader.close();
    }
}
