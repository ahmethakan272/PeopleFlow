package org.example.peopleflow.repository;

import org.example.peopleflow.entity.ExpenseClaim;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ExpenseClaimRepository {

    ExpenseClaim save(ExpenseClaim expenseClaim);

    List<ExpenseClaim> findAll();

    Optional<ExpenseClaim> findById(Long id);

    List<ExpenseClaim> findByEmployeeId(Long employeeId);

    List<ExpenseClaim> findByReviewerId(Long reviewerId);

    List<ExpenseClaim> findByStatus(String status);

    List<ExpenseClaim> findByCategory(String category);

    List<ExpenseClaim> findByExpenseDate(LocalDate expenseDate);

    List<ExpenseClaim> findByEmployeeIdAndStatus(Long employeeId, String status);

    ExpenseClaim update(ExpenseClaim expenseClaim);

    void deleteById(Long id);

    void delete(ExpenseClaim expenseClaim);

    void deleteAll();

    boolean existsById(Long id);

    long count();
}
