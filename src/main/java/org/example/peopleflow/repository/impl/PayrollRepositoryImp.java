package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.repository.PayrollRepository;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class PayrollRepositoryImp implements PayrollRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Payroll save(Payroll payroll) {
        entityManager.persist(payroll);
        return payroll;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findAll() {
        return entityManager.createQuery(
                "SELECT p FROM Payroll p",
                Payroll.class
        ).getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Payroll> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Payroll.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByEmployeeId(Long employeeId) {
        return entityManager.createQuery(
                        "SELECT p FROM Payroll p WHERE p.employee.id = :employeeId",
                        Payroll.class
                ).setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByEmployeeNumber(String employeeNumber) {
        return entityManager.createQuery(
                        "SELECT p FROM Payroll p " +
                                "WHERE p.employee.employeeNumber = :employeeNumber",
                        Payroll.class
                ).setParameter("employeeNumber", employeeNumber)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByStatus(PayrollStatus status) {
        return entityManager.createQuery(
                        "SELECT p FROM Payroll p WHERE p.status = :status",
                        Payroll.class
                ).setParameter("status", status)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Payroll> findByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        List<Payroll> results = entityManager.createQuery(
                        "SELECT p FROM Payroll p " +
                                "WHERE p.employee.id = :employeeId " +
                                "AND p.payrollMonth = :payrollMonth " +
                                "AND p.payrollYear = :payrollYear",
                        Payroll.class
                ).setParameter("employeeId", employeeId)
                .setParameter("payrollMonth", payrollMonth)
                .setParameter("payrollYear", payrollYear)
                .setMaxResults(1)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByPeriod(
            Integer payrollMonth,
            Integer payrollYear) {

        return entityManager.createQuery(
                        "SELECT p FROM Payroll p " +
                                "WHERE p.payrollMonth = :payrollMonth " +
                                "AND p.payrollYear = :payrollYear",
                        Payroll.class
                ).setParameter("payrollMonth", payrollMonth)
                .setParameter("payrollYear", payrollYear)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByYear(Integer payrollYear) {
        return entityManager.createQuery(
                        "SELECT p FROM Payroll p WHERE p.payrollYear = :payrollYear",
                        Payroll.class
                ).setParameter("payrollYear", payrollYear)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findByEmployeeIdAndYear(
            Long employeeId,
            Integer payrollYear) {

        return entityManager.createQuery(
                        "SELECT p FROM Payroll p " +
                                "WHERE p.employee.id = :employeeId " +
                                "AND p.payrollYear = :payrollYear",
                        Payroll.class
                ).setParameter("employeeId", employeeId)
                .setParameter("payrollYear", payrollYear)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findPendingPayrolls() {
        return findByStatus(PayrollStatus.PENDING);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Payroll> findPaidPayrolls() {
        return findByStatus(PayrollStatus.PAID);
    }

    @Override
    public Payroll update(Payroll payroll) {
        return entityManager.merge(payroll);
    }

    @Override
    public void deleteById(Long id) {
        Payroll payroll = entityManager.find(Payroll.class, id);

        if (payroll != null) {
            entityManager.remove(payroll);
        }
    }

    @Override
    public void delete(Payroll payroll) {
        Payroll managedPayroll = entityManager.contains(payroll)
                ? payroll
                : entityManager.merge(payroll);

        entityManager.remove(managedPayroll);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery(
                "DELETE FROM Payroll"
        ).executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(Payroll.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        Long result = entityManager.createQuery(
                        "SELECT COUNT(p) FROM Payroll p " +
                                "WHERE p.employee.id = :employeeId " +
                                "AND p.payrollMonth = :payrollMonth " +
                                "AND p.payrollYear = :payrollYear",
                        Long.class
                ).setParameter("employeeId", employeeId)
                .setParameter("payrollMonth", payrollMonth)
                .setParameter("payrollYear", payrollYear)
                .getSingleResult();

        return result > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager.createQuery(
                "SELECT COUNT(p) FROM Payroll p",
                Long.class
        ).getSingleResult();
    }

    @Override
    @Transactional(readOnly = true)
    public long countByStatus(PayrollStatus status) {
        return entityManager.createQuery(
                        "SELECT COUNT(p) FROM Payroll p WHERE p.status = :status",
                        Long.class
                ).setParameter("status", status)
                .getSingleResult();
    }
}
