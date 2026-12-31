package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.ExpenseClaim;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.ExpenseClaimRepository;
import org.example.peopleflow.repository.impl.ExpenseClaimRepositoryImp;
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
@Import(ExpenseClaimRepositoryImp.class)
class ExpenseClaimRepositoryTest {

    @Autowired
    private ExpenseClaimRepository expenseClaimRepository;

    @PersistenceContext
    private EntityManager entityManager;

    // Test için Employee oluşturur.
    private Employee createEmployee() {
        Employee employee = new Employee();
        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        entityManager.persist(employee);
        return employee;
    }

    // Test için ExpenseClaim oluşturur.
    private ExpenseClaim createExpenseClaim(Employee employee) {
        ExpenseClaim expenseClaim = new ExpenseClaim();

        expenseClaim.setTitle("Test Expense");
        expenseClaim.setDescription("Test description");
        expenseClaim.setCategory(ExpenseCategory.values()[0]);
        expenseClaim.setAmount(new BigDecimal("1500.00"));
        expenseClaim.setCurrency("TRY");
        expenseClaim.setExpenseDate(LocalDate.of(2025, 6, 15));
        expenseClaim.setStatus(ExpenseStatus.values()[0]);
        expenseClaim.setEmployee(employee);

        return expenseClaim;
    }

    // SAVE

    @Test
    void save_shouldSaveExpenseClaim() {
        Employee employee = createEmployee();
        ExpenseClaim expenseClaim = createExpenseClaim(employee);

        ExpenseClaim saved = expenseClaimRepository.save(expenseClaim);

        assertNotNull(saved.getId());
        assertEquals(expenseClaim.getTitle(), saved.getTitle());
        assertNotNull(saved.getCreatedAt());
    }

    // FIND ALL

    @Test
    void findAll_shouldReturnAllExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimRepository.save(createExpenseClaim(employee));
        expenseClaimRepository.save(createExpenseClaim(employee));

        assertEquals(2, expenseClaimRepository.findAll().size());
    }

    // FIND BY ID

    @Test
    void findById_shouldReturnExpenseClaimWhenExists() {
        Employee employee = createEmployee();
        ExpenseClaim expenseClaim = expenseClaimRepository.save(
                createExpenseClaim(employee)
        );

        var result = expenseClaimRepository.findById(expenseClaim.getId());

        assertTrue(result.isPresent());
        assertEquals(expenseClaim.getTitle(), result.get().getTitle());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        var result = expenseClaimRepository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID

    @Test
    void findByEmployeeId_shouldReturnExpenseClaimsOfEmployee() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByEmployeeId(employee.getId());

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoClaimsExist() {
        var result = expenseClaimRepository.findByEmployeeId(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY REVIEWER ID

    @Test
    void findByReviewerId_shouldReturnExpenseClaimsReviewedByEmployee() {
        Employee employee = createEmployee();
        Employee reviewer = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setReviewer(reviewer);

        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByReviewerId(reviewer.getId());

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByReviewerId_shouldReturnEmptyWhenNoClaimsExist() {
        var result = expenseClaimRepository.findByReviewerId(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY STATUS

    @Test
    void findByStatus_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setStatus(ExpenseStatus.values()[0]);

        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByStatus(
                ExpenseStatus.values()[0].name()
        );

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoClaimsMatch() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setStatus(ExpenseStatus.values()[0]);

        expenseClaimRepository.save(expenseClaim);

        ExpenseStatus differentStatus = ExpenseStatus.values().length > 1
                ? ExpenseStatus.values()[1]
                : null;

        if (differentStatus != null) {
            var result = expenseClaimRepository.findByStatus(
                    differentStatus.name()
            );

            assertTrue(result.isEmpty());
        }
    }

    // FIND BY CATEGORY

    @Test
    void findByCategory_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setCategory(ExpenseCategory.values()[0]);

        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByCategory(
                ExpenseCategory.values()[0].name()
        );

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByCategory_shouldReturnEmptyWhenNoClaimsMatch() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setCategory(ExpenseCategory.values()[0]);

        expenseClaimRepository.save(expenseClaim);

        ExpenseCategory differentCategory = ExpenseCategory.values().length > 1
                ? ExpenseCategory.values()[1]
                : null;

        if (differentCategory != null) {
            var result = expenseClaimRepository.findByCategory(
                    differentCategory.name()
            );

            assertTrue(result.isEmpty());
        }
    }

    // FIND BY EXPENSE DATE

    @Test
    void findByExpenseDate_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByExpenseDate(
                expenseClaim.getExpenseDate()
        );

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByExpenseDate_shouldReturnEmptyWhenNoClaimsMatch() {
        var result = expenseClaimRepository.findByExpenseDate(
                LocalDate.of(2020, 1, 1)
        );

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID AND STATUS

    @Test
    void findByEmployeeIdAndStatus_shouldReturnMatchingExpenseClaims() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaim.setStatus(ExpenseStatus.values()[0]);

        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByEmployeeIdAndStatus(
                employee.getId(),
                ExpenseStatus.values()[0].name()
        );

        assertEquals(1, result.size());
        assertEquals(expenseClaim.getId(), result.get(0).getId());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnEmptyWhenNoClaimsMatch() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = createExpenseClaim(employee);
        expenseClaimRepository.save(expenseClaim);

        var result = expenseClaimRepository.findByEmployeeIdAndStatus(
                -1L,
                ExpenseStatus.values()[0].name()
        );

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void update_shouldUpdateExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = expenseClaimRepository.save(
                createExpenseClaim(employee)
        );

        expenseClaim.setTitle("Updated Expense");

        ExpenseClaim updated = expenseClaimRepository.update(expenseClaim);

        assertEquals("Updated Expense", updated.getTitle());
    }

    // DELETE BY ID

    @Test
    void deleteById_shouldDeleteExpenseClaimWhenExists() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = expenseClaimRepository.save(
                createExpenseClaim(employee)
        );

        expenseClaimRepository.deleteById(expenseClaim.getId());

        assertFalse(expenseClaimRepository.existsById(expenseClaim.getId()));
    }

    @Test
    void deleteById_shouldDoNothingWhenNotExists() {
        assertDoesNotThrow(() -> expenseClaimRepository.deleteById(-1L));
    }

    // DELETE

    @Test
    void delete_shouldDeleteExpenseClaim() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = expenseClaimRepository.save(
                createExpenseClaim(employee)
        );

        expenseClaimRepository.delete(expenseClaim);

        assertFalse(expenseClaimRepository.existsById(expenseClaim.getId()));
    }

    // DELETE ALL

    @Test
    void deleteAll_shouldDeleteAllExpenseClaims() {
        Employee employee = createEmployee();

        expenseClaimRepository.save(createExpenseClaim(employee));
        expenseClaimRepository.save(createExpenseClaim(employee));

        expenseClaimRepository.deleteAll();

        assertEquals(0, expenseClaimRepository.count());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Employee employee = createEmployee();

        ExpenseClaim expenseClaim = expenseClaimRepository.save(
                createExpenseClaim(employee)
        );

        assertTrue(expenseClaimRepository.existsById(expenseClaim.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(expenseClaimRepository.existsById(-1L));
    }

    // COUNT

    @Test
    void count_shouldReturnExpenseClaimCount() {
        Employee employee = createEmployee();

        expenseClaimRepository.save(createExpenseClaim(employee));
        expenseClaimRepository.save(createExpenseClaim(employee));

        assertEquals(2, expenseClaimRepository.count());
    }
}