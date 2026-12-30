package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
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

class ExpenseClaimCreateRequestDtoTest {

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
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullTitle() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectBlankTitle() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle(" ");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectTitleLongerThan150Characters() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("A".repeat(151));
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidDescription() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setDescription("Travel expense description.");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectDescriptionLongerThan1000Characters() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setDescription("A".repeat(1001));
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCategory() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullCategory() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidAmount() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAmount() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroAmount() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("0.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAmountWithMoreThanTwoDecimalPlaces() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.123"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAmountWithMoreThanTenIntegerDigits() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("12345678901.00"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidCurrency() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setCurrency("USD");
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectCurrencyLongerThan10Characters() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setCurrency("ABCDEFGHIJK");
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidExpenseDate() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullExpenseDate() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReceiptUrl() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setReceiptUrl("https://example.com/receipt.pdf");
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectReceiptUrlLongerThan500Characters() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setReceiptUrl("A".repeat(501));
        dto.setEmployeeId(1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidEmployeeId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullEmployeeId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroEmployeeId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNegativeEmployeeId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(-1L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptValidReviewerId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setReviewerId(2L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectZeroReviewerId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);
        dto.setReviewerId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldAcceptNullReviewerId() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();
        dto.setTitle("Travel Expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("100.50"));
        dto.setExpenseDate(LocalDate.now());
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldSetDefaultCurrencyToTRY() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();

        assertEquals("TRY", dto.getCurrency());
    }

    @Test
    void shouldSetDefaultStatusToPending() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();

        assertEquals(ExpenseStatus.PENDING, dto.getStatus());
    }
}