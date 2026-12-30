package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class ExpenseClaimUpdateRequestDtoTest {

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
    void shouldAcceptValidTitle() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle(null);
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyTitle() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("a".repeat(151));
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setDescription("İş seyahati ulaşım gideri");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setDescription("a".repeat(1001));
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCategory() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCategory() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(null);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAmount() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAmount() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(null);
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroAmount() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("0.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAmountWithMoreThanTwoDecimalPlaces() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.123"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAmountWithMoreThanTenIntegerDigits() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("12345678901.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCurrency() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setCurrency("TRY");
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCurrencyLongerThan10Characters() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setCurrency("ABCDEFGHIJK");
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidExpenseDate() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullExpenseDate() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(null);
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidStatus() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullStatus() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(null);
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReceiptUrl() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setReceiptUrl("https://example.com/receipt.pdf");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectReceiptUrlLongerThan500Characters() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setReceiptUrl("a".repeat(501));
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidRejectionReason() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setRejectionReason("Belge eksik");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectRejectionReasonLongerThan500Characters() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setRejectionReason("a".repeat(501));
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(null);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReviewerId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);
        dto.setReviewerId(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroReviewerId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);
        dto.setReviewerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullReviewerId() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();
        dto.setTitle("Yol masrafı");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setEmployeeId(1L);
        dto.setReviewerId(null);

        assertTrue(validator.validate(dto).isEmpty());
    }
}