package org.example.peopleflow.service;

import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.repository.PerformanceEvaluationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class PerformanceEvaluationService {

    private final PerformanceEvaluationRepository performanceEvaluationRepository;

    public PerformanceEvaluationService(
            PerformanceEvaluationRepository performanceEvaluationRepository) {
        this.performanceEvaluationRepository = performanceEvaluationRepository;
    }

    // Create

    public PerformanceEvaluation createEvaluation(PerformanceEvaluation evaluation) {
        return performanceEvaluationRepository.save(evaluation);
    }

    // Read

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getAllEvaluations() {
        return performanceEvaluationRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<PerformanceEvaluation> getEvaluationById(Long id) {
        return performanceEvaluationRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByEmployeeId(Long employeeId) {
        return performanceEvaluationRepository.findByEmployeeId(employeeId);
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByEvaluatorId(Long evaluatorId) {
        return performanceEvaluationRepository.findByEvaluatorId(evaluatorId);
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByPeriod(
            EvaluationPeriod evaluationPeriod) {
        return performanceEvaluationRepository.findByEvaluationPeriod(evaluationPeriod);
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByEmployeeIdAndPeriod(
            Long employeeId,
            EvaluationPeriod evaluationPeriod) {

        return performanceEvaluationRepository.findByEmployeeIdAndPeriod(
                employeeId, evaluationPeriod
        );
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        return performanceEvaluationRepository.findByEvaluationDateBetween(
                startDate, endDate
        );
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByPeriodDates(
            LocalDate startDate,
            LocalDate endDate) {

        return performanceEvaluationRepository.findByPeriodDates(
                startDate, endDate
        );
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByEmployeeIdAndDateRange(
            Long employeeId,
            LocalDate startDate,
            LocalDate endDate) {

        return performanceEvaluationRepository.findByEmployeeIdAndEvaluationDateBetween(
                employeeId, startDate, endDate
        );
    }

    @Transactional(readOnly = true)
    public List<PerformanceEvaluation> getEvaluationsByMinimumAverageScore(
            BigDecimal minimumScore) {

        return performanceEvaluationRepository.findByMinimumAverageScore(minimumScore);
    }

    @Transactional(readOnly = true)
    public Optional<PerformanceEvaluation> getEvaluationByIdAndEmployeeId(
            Long id,
            Long employeeId) {

        return performanceEvaluationRepository.findByIdAndEmployeeId(id, employeeId);
    }

    // Update

    public PerformanceEvaluation updateEvaluation(PerformanceEvaluation evaluation) {
        return performanceEvaluationRepository.update(evaluation);
    }

    // Delete

    public void deleteEvaluationById(Long id) {
        performanceEvaluationRepository.deleteById(id);
    }

    public void deleteEvaluation(PerformanceEvaluation evaluation) {
        performanceEvaluationRepository.delete(evaluation);
    }

    public void deleteAllEvaluations() {
        performanceEvaluationRepository.deleteAll();
    }

    // Exists

    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return performanceEvaluationRepository.existsById(id);
    }

    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {
        return performanceEvaluationRepository.existsByEmployeeId(employeeId);
    }

    // Count

    @Transactional(readOnly = true)
    public long getEvaluationCount() {
        return performanceEvaluationRepository.count();
    }

    @Transactional(readOnly = true)
    public long getEvaluationCountByEmployeeId(Long employeeId) {
        return performanceEvaluationRepository.countByEmployeeId(employeeId);
    }
}
