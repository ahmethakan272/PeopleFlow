
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.dto.response.ExpenseClaimResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.ExpenseClaim;
import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import org.example.peopleflow.mapper.ExpenseClaimMapper;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class ExpenseClaimMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        ExpenseClaimCreateRequestDto dto = new ExpenseClaimCreateRequestDto();

        dto.setTitle("Travel Expense");
        dto.setDescription("Business trip expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("1500.50"));
        dto.setCurrency("TRY");
        dto.setExpenseDate(LocalDate.of(2026, 1, 10));
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setReceiptUrl("receipt.pdf");

        Employee employee = new Employee();
        employee.setId(1L);

        Employee reviewer = new Employee();
        reviewer.setId(2L);

        ExpenseClaim expenseClaim = ExpenseClaimMapper.toEntity(
                dto, employee, reviewer
        );

        assertEquals(dto.getTitle(), expenseClaim.getTitle());
        assertEquals(dto.getDescription(), expenseClaim.getDescription());
        assertEquals(dto.getCategory(), expenseClaim.getCategory());
        assertEquals(dto.getAmount(), expenseClaim.getAmount());
        assertEquals(dto.getCurrency(), expenseClaim.getCurrency());
        assertEquals(dto.getExpenseDate(), expenseClaim.getExpenseDate());
        assertEquals(dto.getStatus(), expenseClaim.getStatus());
        assertEquals(dto.getReceiptUrl(), expenseClaim.getReceiptUrl());

        assertSame(employee, expenseClaim.getEmployee());
        assertSame(reviewer, expenseClaim.getReviewer());
    }

    @Test
    void shouldUpdateExistingEntity() {
        ExpenseClaimUpdateRequestDto dto = new ExpenseClaimUpdateRequestDto();

        dto.setTitle("Updated Travel Expense");
        dto.setDescription("Updated business trip expense");
        dto.setCategory(ExpenseCategory.values()[0]);
        dto.setAmount(new BigDecimal("2500.75"));
        dto.setCurrency("TRY");
        dto.setExpenseDate(LocalDate.of(2026, 2, 10));
        dto.setStatus(ExpenseStatus.PENDING);
        dto.setReceiptUrl("updated-receipt.pdf");
        dto.setRejectionReason("Incorrect receipt");

        Employee employee = new Employee();
        employee.setId(3L);

        Employee reviewer = new Employee();
        reviewer.setId(4L);

        ExpenseClaim expenseClaim = new ExpenseClaim();

        ExpenseClaimMapper.updateEntity(
                dto, expenseClaim, employee, reviewer
        );

        assertEquals(dto.getTitle(), expenseClaim.getTitle());
        assertEquals(dto.getDescription(), expenseClaim.getDescription());
        assertEquals(dto.getCategory(), expenseClaim.getCategory());
        assertEquals(dto.getAmount(), expenseClaim.getAmount());
        assertEquals(dto.getCurrency(), expenseClaim.getCurrency());
        assertEquals(dto.getExpenseDate(), expenseClaim.getExpenseDate());
        assertEquals(dto.getStatus(), expenseClaim.getStatus());
        assertEquals(dto.getReceiptUrl(), expenseClaim.getReceiptUrl());
        assertEquals(dto.getRejectionReason(), expenseClaim.getRejectionReason());

        assertSame(employee, expenseClaim.getEmployee());
        assertSame(reviewer, expenseClaim.getReviewer());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        ExpenseClaim expenseClaim = new ExpenseClaim();

        expenseClaim.setId(10L);
        expenseClaim.setTitle("Travel Expense");
        expenseClaim.setDescription("Business trip expense");
        expenseClaim.setCategory(ExpenseCategory.values()[0]);
        expenseClaim.setAmount(new BigDecimal("1500.50"));
        expenseClaim.setCurrency("TRY");
        expenseClaim.setExpenseDate(LocalDate.of(2026, 1, 10));
        expenseClaim.setStatus(ExpenseStatus.PENDING);
        expenseClaim.setReceiptUrl("receipt.pdf");
        expenseClaim.setRejectionReason(null);

        LocalDateTime reviewedAt = LocalDateTime.of(2026, 1, 11, 10, 0);
        expenseClaim.setReviewedAt(reviewedAt);

        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");

        Employee reviewer = new Employee();
        reviewer.setId(2L);
        reviewer.setFirstName("Mehmet");
        reviewer.setLastName("Demir");

        expenseClaim.setEmployee(employee);
        expenseClaim.setReviewer(reviewer);

        ExpenseClaimResponseDto dto =
                ExpenseClaimMapper.toResponseDto(expenseClaim);

        assertEquals(10L, dto.getId());
        assertEquals("Travel Expense", dto.getTitle());
        assertEquals("Business trip expense", dto.getDescription());
        assertEquals(expenseClaim.getCategory(), dto.getCategory());
        assertEquals(new BigDecimal("1500.50"), dto.getAmount());
        assertEquals("TRY", dto.getCurrency());
        assertEquals(expenseClaim.getExpenseDate(), dto.getExpenseDate());
        assertEquals(ExpenseStatus.PENDING, dto.getStatus());
        assertEquals("receipt.pdf", dto.getReceiptUrl());
        assertNull(dto.getRejectionReason());
        assertEquals(reviewedAt, dto.getReviewedAt());

        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ali Yılmaz", dto.getEmployeeName());

        assertEquals(2L, dto.getReviewerId());
        assertEquals("Mehmet Demir", dto.getReviewerName());
    }

    @Test
    void shouldMapEntityWhenEmployeeAndReviewerAreNull() {
        ExpenseClaim expenseClaim = new ExpenseClaim();

        expenseClaim.setId(10L);
        expenseClaim.setTitle("Travel Expense");
        expenseClaim.setEmployee(null);
        expenseClaim.setReviewer(null);

        ExpenseClaimResponseDto dto =
                ExpenseClaimMapper.toResponseDto(expenseClaim);

        assertEquals(10L, dto.getId());
        assertEquals("Travel Expense", dto.getTitle());

        assertNull(dto.getEmployeeId());
        assertNull(dto.getEmployeeName());

        assertNull(dto.getReviewerId());
        assertNull(dto.getReviewerName());
    }
}
