package org.example.peopleflow.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Service
public class PayrollPdfService {

    private static final Color DARK_BLUE =
            new Color(31, 55, 82);

    private static final Color LIGHT_BLUE =
            new Color(235, 241, 247);

    private static final Color BORDER =
            new Color(210, 218, 226);

    private static final Font TITLE_FONT =
            new Font(Font.HELVETICA, 18, Font.BOLD, DARK_BLUE);

    private static final Font SECTION_FONT =
            new Font(Font.HELVETICA, 11, Font.BOLD, DARK_BLUE);

    private static final Font HEADER_FONT =
            new Font(Font.HELVETICA, 9, Font.BOLD, Color.WHITE);

    private static final Font NORMAL_FONT =
            new Font(Font.HELVETICA, 9, Font.NORMAL, Color.BLACK);

    private static final Font BOLD_FONT =
            new Font(Font.HELVETICA, 9, Font.BOLD, Color.BLACK);

    private static final NumberFormat CURRENCY =
            NumberFormat.getNumberInstance(Locale.forLanguageTag("tr-TR"));

    public byte[] generatePayrollPdf(PayrollResponseDto payroll) {

        if (payroll == null) {
            throw new IllegalArgumentException("Payroll cannot be null");
        }

        try {
            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();

            Document document = new Document(
                    PageSize.A4,
                    45, 45, 45, 45
            );

            PdfWriter.getInstance(document, outputStream);

            document.open();

            addTitle(document);
            addEmployeeInformation(document, payroll);
            addPayrollPeriod(document, payroll);
            addEarnings(document, payroll);
            addPaymentInformation(document, payroll);
            addDescription(document, payroll);
            addFooter(document);

            document.close();

            return outputStream.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException(
                    "Payroll PDF could not be generated", e
            );
        }
    }

    private void addTitle(Document document) throws Exception {

        Paragraph title = new Paragraph(
                "PEOPLEFLOW",
                new Font(Font.HELVETICA, 10, Font.BOLD, DARK_BLUE)
        );

        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);

        Paragraph subtitle = new Paragraph(
                "MAAS BORDROSU",
                TITLE_FONT
        );

        subtitle.setAlignment(Element.ALIGN_CENTER);
        subtitle.setSpacingBefore(8);
        subtitle.setSpacingAfter(20);

        document.add(subtitle);
    }

    private void addEmployeeInformation(
            Document document,
            PayrollResponseDto payroll
    ) throws Exception {

        addSectionTitle(document, "CALISAN BILGILERI");

        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{1, 2});
        table.setSpacingAfter(15);

        addInfoRow(table, "Calisan Adi", safe(payroll.getEmployeeName()));
        addInfoRow(table, "Calisan Numarasi", safe(payroll.getEmployeeNumber()));
        addInfoRow(table, "Calisan ID", safe(payroll.getEmployeeId()));

        document.add(table);
    }

    private void addPayrollPeriod(
            Document document,
            PayrollResponseDto payroll
    ) throws Exception {

        addSectionTitle(document, "BORDRO DONEMI");

        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{1, 2});
        table.setSpacingAfter(15);

        addInfoRow(table, "Bordro Ayi", safe(payroll.getPayrollMonth()));
        addInfoRow(table, "Bordro Yili", safe(payroll.getPayrollYear()));
        addInfoRow(table, "Odeme Tarihi", safe(payroll.getPaymentDate()));

        document.add(table);
    }

    private void addEarnings(
            Document document,
            PayrollResponseDto payroll
    ) throws Exception {

        addSectionTitle(document, "KAZANC KALEMLERI");

        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{2, 1});
        table.setSpacingAfter(10);

        addHeaderCell(table, "KAZANC TURU");
        addHeaderCell(table, "TUTAR");

        addEarningRow(table, "Brut Maas", payroll.getGrossSalary());
        addEarningRow(table, "Prim / Bonus", payroll.getBonus());
        addEarningRow(table, "Fazla Mesai Ucreti", payroll.getOvertimePay());
        addEarningRow(table, "Ek Odeme", payroll.getAdditionalPayment());

        BigDecimal total = value(payroll.getGrossSalary())
                .add(value(payroll.getBonus()))
                .add(value(payroll.getOvertimePay()))
                .add(value(payroll.getAdditionalPayment()));

        PdfPCell totalLabel = new PdfPCell(
                new Phrase("TOPLAM KAZANC", BOLD_FONT)
        );

        totalLabel.setBackgroundColor(LIGHT_BLUE);
        totalLabel.setPadding(9);

        PdfPCell totalValue = new PdfPCell(
                new Phrase(formatMoney(total) + " TL", BOLD_FONT)
        );

        totalValue.setBackgroundColor(LIGHT_BLUE);
        totalValue.setHorizontalAlignment(Element.ALIGN_RIGHT);
        totalValue.setPadding(9);

        table.addCell(totalLabel);
        table.addCell(totalValue);

        document.add(table);
    }

    private void addPaymentInformation(
            Document document,
            PayrollResponseDto payroll
    ) throws Exception {

        addSectionTitle(document, "ODEME BILGILERI");

        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setWidths(new float[]{1, 2});
        table.setSpacingAfter(15);

        addInfoRow(table, "Odeme Durumu", safe(payroll.getStatus()));
        addInfoRow(table, "Odeme Tarihi", safe(payroll.getPaymentDate()));

        document.add(table);
    }

    private void addDescription(
            Document document,
            PayrollResponseDto payroll
    ) throws Exception {

        if (payroll.getDescription() == null
                || payroll.getDescription().isBlank()) {
            return;
        }

        addSectionTitle(document, "ACIKLAMA");

        Paragraph description = new Paragraph(
                payroll.getDescription(),
                NORMAL_FONT
        );

        description.setSpacingAfter(20);
        document.add(description);
    }

    private void addFooter(Document document) throws Exception {

        Paragraph footer = new Paragraph(
                "Bu belge PeopleFlow sistemi tarafindan olusturulmustur.",
                new Font(Font.HELVETICA, 8, Font.ITALIC, Color.GRAY)
        );

        footer.setAlignment(Element.ALIGN_CENTER);
        footer.setSpacingBefore(25);

        document.add(footer);
    }

    private void addSectionTitle(
            Document document,
            String title
    ) throws Exception {

        Paragraph paragraph = new Paragraph(title, SECTION_FONT);
        paragraph.setSpacingBefore(8);
        paragraph.setSpacingAfter(8);

        document.add(paragraph);
    }

    private void addInfoRow(
            PdfPTable table,
            String label,
            String value
    ) {

        PdfPCell labelCell = new PdfPCell(
                new Phrase(label, BOLD_FONT)
        );

        labelCell.setBackgroundColor(LIGHT_BLUE);
        labelCell.setPadding(8);

        PdfPCell valueCell = new PdfPCell(
                new Phrase(value, NORMAL_FONT)
        );

        valueCell.setPadding(8);

        table.addCell(labelCell);
        table.addCell(valueCell);
    }

    private void addHeaderCell(
            PdfPTable table,
            String value
    ) {

        PdfPCell cell = new PdfPCell(
                new Phrase(value, HEADER_FONT)
        );

        cell.setBackgroundColor(DARK_BLUE);
        cell.setPadding(9);

        table.addCell(cell);
    }

    private void addEarningRow(
            PdfPTable table,
            String label,
            BigDecimal amount
    ) {

        PdfPCell labelCell = new PdfPCell(
                new Phrase(label, NORMAL_FONT)
        );

        labelCell.setPadding(8);

        PdfPCell amountCell = new PdfPCell(
                new Phrase(formatMoney(amount) + " TL", NORMAL_FONT)
        );

        amountCell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        amountCell.setPadding(8);

        table.addCell(labelCell);
        table.addCell(amountCell);
    }

    private BigDecimal value(BigDecimal amount) {
        return amount == null ? BigDecimal.ZERO : amount;
    }

    private String formatMoney(BigDecimal amount) {
        return CURRENCY.format(value(amount));
    }

    private String safe(Object value) {
        return value == null ? "-" : value.toString();
    }
}
