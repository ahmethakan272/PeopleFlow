package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.repository.PerformanceEvaluationRepository;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class PerformanceEvaluationRepositoryImp
        implements PerformanceEvaluationRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public PerformanceEvaluation save(PerformanceEvaluation evaluation) {
        entityManager.persist(evaluation);
        return evaluation;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findAll() {
        return entityManager.createQuery(
                "SELECT p FROM PerformanceEvaluation p",
                PerformanceEvaluation.class
        ).getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<PerformanceEvaluation> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(PerformanceEvaluation.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEmployeeId(Long employeeId) {
        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.employee.id = :employeeId",
                        PerformanceEvaluation.class
                ).setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEvaluatorId(Long evaluatorId) {
        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.evaluator.id = :evaluatorId",
                        PerformanceEvaluation.class
                ).setParameter("evaluatorId", evaluatorId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEvaluationPeriod(
            EvaluationPeriod evaluationPeriod) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.evaluationPeriod = :evaluationPeriod",
                        PerformanceEvaluation.class
                ).setParameter("evaluationPeriod", evaluationPeriod)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEmployeeIdAndPeriod(
            Long employeeId,
            EvaluationPeriod evaluationPeriod) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.employee.id = :employeeId " +
                                "AND p.evaluationPeriod = :evaluationPeriod",
                        PerformanceEvaluation.class
                ).setParameter("employeeId", employeeId)
                .setParameter("evaluationPeriod", evaluationPeriod)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEvaluationDateBetween(
            LocalDate startDate,
            LocalDate endDate) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.evaluationDate BETWEEN :startDate AND :endDate",
                        PerformanceEvaluation.class
                ).setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByPeriodDates(
            LocalDate startDate,
            LocalDate endDate) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.periodStartDate <= :endDate " +
                                "AND p.periodEndDate >= :startDate",
                        PerformanceEvaluation.class
                ).setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByEmployeeIdAndEvaluationDateBetween(
            Long employeeId,
            LocalDate startDate,
            LocalDate endDate) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.employee.id = :employeeId " +
                                "AND p.evaluationDate BETWEEN :startDate AND :endDate",
                        PerformanceEvaluation.class
                ).setParameter("employeeId", employeeId)
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> findByMinimumAverageScore(
            BigDecimal minimumScore) {

        return entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.averageScore >= :minimumScore",
                        PerformanceEvaluation.class
                ).setParameter("minimumScore", minimumScore)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<PerformanceEvaluation> findByIdAndEmployeeId(
            Long id,
            Long employeeId) {

        List<PerformanceEvaluation> results = entityManager.createQuery(
                        "SELECT p FROM PerformanceEvaluation p " +
                                "WHERE p.id = :id AND p.employee.id = :employeeId",
                        PerformanceEvaluation.class
                ).setParameter("id", id)
                .setParameter("employeeId", employeeId)
                .setMaxResults(1)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    public PerformanceEvaluation update(PerformanceEvaluation evaluation) {
        return entityManager.merge(evaluation);
    }

    @Override
    public void deleteById(Long id) {
        PerformanceEvaluation evaluation =
                entityManager.find(PerformanceEvaluation.class, id);

        if (evaluation != null) {
            entityManager.remove(evaluation);
        }
    }

    @Override
    public void delete(PerformanceEvaluation evaluation) {
        PerformanceEvaluation managedEvaluation =
                entityManager.contains(evaluation)
                        ? evaluation
                        : entityManager.merge(evaluation);

        entityManager.remove(managedEvaluation);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery(
                "DELETE FROM PerformanceEvaluation"
        ).executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(
                PerformanceEvaluation.class, id
        ) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {
        Long result = entityManager.createQuery(
                        "SELECT COUNT(p) FROM PerformanceEvaluation p " +
                                "WHERE p.employee.id = :employeeId",
                        Long.class
                ).setParameter("employeeId", employeeId)
                .getSingleResult();

        return result > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager.createQuery(
                "SELECT COUNT(p) FROM PerformanceEvaluation p",
                Long.class
        ).getSingleResult();
    }

    @Override
    @Transactional(readOnly = true)
    public long countByEmployeeId(Long employeeId) {
        return entityManager.createQuery(
                        "SELECT COUNT(p) FROM PerformanceEvaluation p " +
                                "WHERE p.employee.id = :employeeId",
                        Long.class
                ).setParameter("employeeId", employeeId)
                .getSingleResult();
    }
}
