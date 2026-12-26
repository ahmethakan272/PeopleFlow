package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.ExpenseClaim;
import org.example.peopleflow.enums.ExpenseCategory;
import org.example.peopleflow.enums.ExpenseStatus;
import org.example.peopleflow.repository.ExpenseClaimRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class ExpenseClaimRepositoryImp implements ExpenseClaimRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public ExpenseClaim save(ExpenseClaim expenseClaim) {
        entityManager.persist(expenseClaim);
        return expenseClaim;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findAll() {
        return entityManager
                .createQuery("SELECT e FROM ExpenseClaim e", ExpenseClaim.class)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ExpenseClaim> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(ExpenseClaim.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.employee.id = :employeeId",
                        ExpenseClaim.class
                )
                .setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByReviewerId(Long reviewerId) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.reviewer.id = :reviewerId",
                        ExpenseClaim.class
                )
                .setParameter("reviewerId", reviewerId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.status = :status",
                        ExpenseClaim.class
                )
                .setParameter("status", ExpenseStatus.valueOf(status))
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByCategory(String category) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.category = :category",
                        ExpenseClaim.class
                )
                .setParameter("category", ExpenseCategory.valueOf(category))
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByExpenseDate(LocalDate expenseDate) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.expenseDate = :expenseDate",
                        ExpenseClaim.class
                )
                .setParameter("expenseDate", expenseDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExpenseClaim> findByEmployeeIdAndStatus(Long employeeId, String status) {
        return entityManager
                .createQuery(
                        "SELECT e FROM ExpenseClaim e WHERE e.employee.id = :employeeId AND e.status = :status",
                        ExpenseClaim.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("status", ExpenseStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public ExpenseClaim update(ExpenseClaim expenseClaim) {
        return entityManager.merge(expenseClaim);
    }

    @Override
    public void deleteById(Long id) {
        ExpenseClaim expenseClaim = entityManager.find(ExpenseClaim.class, id);

        if (expenseClaim != null) {
            entityManager.remove(expenseClaim);
        }
    }

    @Override
    public void delete(ExpenseClaim expenseClaim) {
        ExpenseClaim managedExpenseClaim = entityManager.contains(expenseClaim)
                ? expenseClaim
                : entityManager.merge(expenseClaim);

        entityManager.remove(managedExpenseClaim);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery("DELETE FROM ExpenseClaim e")
                .executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(ExpenseClaim.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(e) FROM ExpenseClaim e", Long.class)
                .getSingleResult();
    }
}
