package org.example.peopleflow.repository;

import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EvaluationPeriod;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface PerformanceEvaluationRepository {

    PerformanceEvaluation save(PerformanceEvaluation evaluation);

    List<PerformanceEvaluation> findAll();

    Optional<PerformanceEvaluation> findById(Long id);

    List<PerformanceEvaluation> findByEmployeeId(Long employeeId);

    List<PerformanceEvaluation> findByEvaluatorId(Long evaluatorId);

    List<PerformanceEvaluation> findByEvaluationPeriod(
            EvaluationPeriod evaluationPeriod
    );

    List<PerformanceEvaluation> findByEmployeeIdAndPeriod(
            Long employeeId,
            EvaluationPeriod evaluationPeriod
    );

    List<PerformanceEvaluation> findByEvaluationDateBetween(
            LocalDate startDate,
            LocalDate endDate
    );

    List<PerformanceEvaluation> findByPeriodDates(
            LocalDate startDate,
            LocalDate endDate
    );

    List<PerformanceEvaluation> findByEmployeeIdAndEvaluationDateBetween(
            Long employeeId,
            LocalDate startDate,
            LocalDate endDate
    );

    List<PerformanceEvaluation> findByMinimumAverageScore(
            BigDecimal minimumScore
    );

    Optional<PerformanceEvaluation> findByIdAndEmployeeId(
            Long id,
            Long employeeId
    );

    PerformanceEvaluation update(PerformanceEvaluation evaluation);

    void deleteById(Long id);

    void delete(PerformanceEvaluation evaluation);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByEmployeeId(Long employeeId);

    long count();

    long countByEmployeeId(Long employeeId);
}
