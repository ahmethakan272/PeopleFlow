
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.dto.response.ExpenseClaimResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.ExpenseClaim;
import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.ExpenseClaimRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.ExpenseClaimRepositoryImp;
import org.example.peopleflow.service.ExpenseClaimService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        ExpenseClaimService.class,
        ExpenseClaimRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class ExpenseClaimServiceIntegrationTest {

    @Autowired
    private ExpenseClaimService expenseClaimService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private ExpenseClaimRepository expenseClaimRepository;

    // Create

    @Test
    void createExpenseClaim_shouldCreateExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        assertNotNull(created.getId());
        assertEquals(employee.getId(), created.getEmployeeId());
        assertEquals("Travel Expense", created.getTitle());
        assertEquals(new BigDecimal("1500.00"), created.getAmount());
    }

    @Test
    void createExpenseClaim_shouldCreateExpenseClaimWithReviewer() {
        Employee employee = createEmployee();
        Employee reviewer = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), reviewer.getId())
                );

        assertNotNull(created.getId());
        assertEquals(employee.getId(), created.getEmployeeId());
        assertEquals(reviewer.getId(), created.getReviewerId());
    }

    @Test
    void createExpenseClaim_shouldCreateExpenseClaimWithoutReviewer() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        assertNotNull(created.getId());
        assertNull(created.getReviewerId());
    }

    @Test
    void createExpenseClaim_shouldThrowExceptionWhenEmployeeDoesNotExist() {
        ExpenseClaimCreateRequestDto dto =
                createCreateDto(99999L, null);

        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.createExpenseClaim(dto)
        );
    }

    @Test
    void createExpenseClaim_shouldThrowExceptionWhenReviewerDoesNotExist() {
        Employee employee = createEmployee();

        ExpenseClaimCreateRequestDto dto =
                createCreateDto(employee.getId(), 99999L);

        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.createExpenseClaim(dto)
        );
    }

    // Get All

    @Test
    void getAllExpenseClaims_shouldReturnAllExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(2, expenseClaimService.getAllExpenseClaims().size());
    }

    // Get By ID

    @Test
    void getExpenseClaimById_shouldReturnExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        ExpenseClaimResponseDto found =
                expenseClaimService.getExpenseClaimById(created.getId());

        assertEquals(created.getId(), found.getId());
        assertEquals(created.getTitle(), found.getTitle());
    }

    @Test
    void getExpenseClaimById_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.getExpenseClaimById(99999L)
        );
    }

    // Get By Employee ID

    @Test
    void getExpenseClaimsByEmployeeId_shouldReturnExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(
                2,
                expenseClaimService.getExpenseClaimsByEmployeeId(
                        employee.getId()
                ).size()
        );
    }

    @Test
    void getExpenseClaimsByEmployeeId_shouldReturnEmptyListWhenNoClaimsExist() {
        Employee employee = createEmployee();

        assertTrue(
                expenseClaimService.getExpenseClaimsByEmployeeId(
                        employee.getId()
                ).isEmpty()
        );
    }

    // Get By Reviewer ID

    @Test
    void getExpenseClaimsByReviewerId_shouldReturnExpenseClaims() {
        Employee employee = createEmployee();
        Employee reviewer = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), reviewer.getId())
        );

        assertEquals(
                1,
                expenseClaimService.getExpenseClaimsByReviewerId(
                        reviewer.getId()
                ).size()
        );
    }

    @Test
    void getExpenseClaimsByReviewerId_shouldReturnEmptyListWhenNoClaimsExist() {
        Employee reviewer = createEmployee();

        assertTrue(
                expenseClaimService.getExpenseClaimsByReviewerId(
                        reviewer.getId()
                ).isEmpty()
        );
    }

    // Get By Status

    @Test
    void getExpenseClaimsByStatus_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(
                1,
                expenseClaimService.getExpenseClaimsByStatus(
                        ExpenseStatus.PENDING.name()
                ).size()
        );
    }

    // Get By Category

    @Test
    void getExpenseClaimsByCategory_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(
                1,
                expenseClaimService.getExpenseClaimsByCategory(
                        ExpenseCategory.values()[0].name()
                ).size()
        );
    }

    // Get By Expense Date

    @Test
    void getExpenseClaimsByExpenseDate_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        LocalDate expenseDate = LocalDate.of(2025, 6, 15);

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(
                1,
                expenseClaimService.getExpenseClaimsByExpenseDate(
                        expenseDate
                ).size()
        );
    }

    @Test
    void getExpenseClaimsByExpenseDate_shouldReturnEmptyListWhenNoClaimsExist() {
        assertTrue(
                expenseClaimService.getExpenseClaimsByExpenseDate(
                        LocalDate.of(2024, 1, 1)
                ).isEmpty()
        );
    }

    // Get By Employee ID And Status

    @Test
    void getExpenseClaimsByEmployeeIdAndStatus_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(
                1,
                expenseClaimService.getExpenseClaimsByEmployeeIdAndStatus(
                        employee.getId(),
                        ExpenseStatus.PENDING.name()
                ).size()
        );
    }

    // Update

    @Test
    void updateExpenseClaim_shouldUpdateExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        ExpenseClaimUpdateRequestDto updateDto =
                createUpdateDto(employee.getId(), null);

        ExpenseClaimResponseDto updated =
                expenseClaimService.updateExpenseClaim(
                        created.getId(),
                        updateDto
                );

        assertEquals(created.getId(), updated.getId());
        assertEquals("Updated Expense", updated.getTitle());
        assertEquals(new BigDecimal("2000.00"), updated.getAmount());
    }

    @Test
    void updateExpenseClaim_shouldUpdateReviewer() {
        Employee employee = createEmployee();
        Employee reviewer = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        ExpenseClaimResponseDto updated =
                expenseClaimService.updateExpenseClaim(
                        created.getId(),
                        createUpdateDto(employee.getId(), reviewer.getId())
                );

        assertEquals(reviewer.getId(), updated.getReviewerId());
    }

    @Test
    void updateExpenseClaim_shouldRemoveReviewer() {
        Employee employee = createEmployee();
        Employee reviewer = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), reviewer.getId())
                );

        ExpenseClaimResponseDto updated =
                expenseClaimService.updateExpenseClaim(
                        created.getId(),
                        createUpdateDto(employee.getId(), null)
                );

        assertNull(updated.getReviewerId());
    }

    @Test
    void updateExpenseClaim_shouldThrowExceptionWhenExpenseClaimDoesNotExist() {
        Employee employee = createEmployee();

        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.updateExpenseClaim(
                        99999L,
                        createUpdateDto(employee.getId(), null)
                )
        );
    }

    @Test
    void updateExpenseClaim_shouldThrowExceptionWhenEmployeeDoesNotExist() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.updateExpenseClaim(
                        created.getId(),
                        createUpdateDto(99999L, null)
                )
        );
    }

    @Test
    void updateExpenseClaim_shouldThrowExceptionWhenReviewerDoesNotExist() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.updateExpenseClaim(
                        created.getId(),
                        createUpdateDto(employee.getId(), 99999L)
                )
        );
    }

    // Delete

    @Test
    void deleteExpenseClaim_shouldDeleteExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        expenseClaimService.deleteExpenseClaim(created.getId());

        assertFalse(expenseClaimService.existsById(created.getId()));
    }

    @Test
    void deleteExpenseClaim_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                IllegalArgumentException.class,
                () -> expenseClaimService.deleteExpenseClaim(99999L)
        );
    }

    // Delete All

    @Test
    void deleteAllExpenseClaims_shouldDeleteAllExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        expenseClaimService.deleteAllExpenseClaims();

        assertEquals(0, expenseClaimService.countExpenseClaims());
    }

    // Exists By ID

    @Test
    void existsById_shouldReturnTrueWhenExpenseClaimExists() {
        Employee employee = createEmployee();

        ExpenseClaimResponseDto created =
                expenseClaimService.createExpenseClaim(
                        createCreateDto(employee.getId(), null)
                );

        assertTrue(expenseClaimService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenExpenseClaimDoesNotExist() {
        assertFalse(expenseClaimService.existsById(99999L));
    }

    // Count

    @Test
    void countExpenseClaims_shouldReturnCorrectCount() {
        Employee employee = createEmployee();

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        expenseClaimService.createExpenseClaim(
                createCreateDto(employee.getId(), null)
        );

        assertEquals(2L, expenseClaimService.countExpenseClaims());
    }

    // Helper Methods

    private ExpenseClaimCreateRequestDto createCreateDto(
            Long employeeId,
            Long reviewerId) {

        return new ExpenseClaimCreateRequestDto(
                "Travel Expense",
                "Business travel expense",
                ExpenseCategory.values()[0],
                new BigDecimal("1500.00"),
                "TRY",
                LocalDate.of(2025, 6, 15),
                ExpenseStatus.PENDING,
                "receipt-test.pdf",
                employeeId,
                reviewerId
        );
    }

    private ExpenseClaimUpdateRequestDto createUpdateDto(
            Long employeeId,
            Long reviewerId) {

        return new ExpenseClaimUpdateRequestDto(
                "Updated Expense",
                "Updated expense description",
                ExpenseCategory.values()[0],
                new BigDecimal("2000.00"),
                "TRY",
                LocalDate.of(2025, 6, 20),
                ExpenseStatus.APPROVED,
                "updated-receipt.pdf",
                null,
                employeeId,
                reviewerId
        );
    }

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        Employee employee = new Employee();
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }
}
