package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.PerformanceEvaluationMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PerformanceEvaluationRepository;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class PerformanceEvaluationService {

    private final PerformanceEvaluationRepository evaluationRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    public PerformanceEvaluationService(
            PerformanceEvaluationRepository evaluationRepository,
            EmployeeRepository employeeRepository,
            UserRepository userRepository
    ) {
        this.evaluationRepository = evaluationRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }

    // CREATE
    public PerformanceEvaluationResponseDto createEvaluation(
            PerformanceEvaluationCreateRequestDto dto
    ) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        Employee evaluator = employeeRepository.findById(dto.getEvaluatorId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Evaluator not found"));

        validatePeriodDates(
                dto.getPeriodStartDate(),
                dto.getPeriodEndDate()
        );

        PerformanceEvaluation evaluation =
                PerformanceEvaluationMapper.toEntity(dto, employee, evaluator);

        evaluation.setAverageScore(calculateAverageScore(evaluation));

        PerformanceEvaluation savedEvaluation =
                evaluationRepository.save(evaluation);

        return PerformanceEvaluationMapper.toResponseDto(savedEvaluation);
    }

    // GET ALL
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getAllEvaluations() {

        return evaluationRepository.findAll()
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET MY EVALUATIONS user üzerinden kontrollu
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getMyEvaluations(
            String username
    ) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Employee employee = employeeRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee profile not found"));

        return evaluationRepository.findByEmployeeId(employee.getId())
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY ID
    @Transactional(readOnly = true)
    public PerformanceEvaluationResponseDto getEvaluationById(Long id) {

        PerformanceEvaluation evaluation = getEvaluationEntity(id);

        return PerformanceEvaluationMapper.toResponseDto(evaluation);
    }

    // GET BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByEmployeeId(
            Long employeeId
    ) {
        return evaluationRepository.findByEmployeeId(employeeId)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EVALUATOR ID
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByEvaluatorId(
            Long evaluatorId
    ) {
        return evaluationRepository.findByEvaluatorId(evaluatorId)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EVALUATION PERIOD
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByEvaluationPeriod(
            EvaluationPeriod period
    ) {
        return evaluationRepository.findByEvaluationPeriod(period)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EMPLOYEE ID AND PERIOD
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByEmployeeIdAndPeriod(
            Long employeeId,
            EvaluationPeriod period
    ) {
        return evaluationRepository
                .findByEmployeeIdAndPeriod(employeeId, period)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EVALUATION DATE RANGE
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByEvaluationDateBetween(
            LocalDate startDate,
            LocalDate endDate
    ) {
        validateDateRange(startDate, endDate);

        return evaluationRepository
                .findByEvaluationDateBetween(startDate, endDate)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY PERIOD DATES
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByPeriodDates(
            LocalDate startDate,
            LocalDate endDate
    ) {
        validateDateRange(startDate, endDate);

        return evaluationRepository.findByPeriodDates(startDate, endDate)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EMPLOYEE ID AND EVALUATION DATE RANGE
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto>
    getByEmployeeIdAndEvaluationDateBetween(
            Long employeeId,
            LocalDate startDate,
            LocalDate endDate
    ) {
        validateDateRange(startDate, endDate);

        return evaluationRepository
                .findByEmployeeIdAndEvaluationDateBetween(
                        employeeId, startDate, endDate)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY MINIMUM AVERAGE SCORE
    @Transactional(readOnly = true)
    public List<PerformanceEvaluationResponseDto> getByMinimumAverageScore(
            BigDecimal minimumScore
    ) {
        return evaluationRepository.findByMinimumAverageScore(minimumScore)
                .stream()
                .map(PerformanceEvaluationMapper::toResponseDto)
                .toList();
    }

    // GET BY EVALUATION ID AND EMPLOYEE ID
    @Transactional(readOnly = true)
    public PerformanceEvaluationResponseDto getByIdAndEmployeeId(
            Long id,
            Long employeeId
    ) {
        PerformanceEvaluation evaluation = evaluationRepository
                .findByIdAndEmployeeId(id, employeeId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Evaluation not found"));

        return PerformanceEvaluationMapper.toResponseDto(evaluation);
    }

    // UPDATE
    public PerformanceEvaluationResponseDto updateEvaluation(
            Long id,
            PerformanceEvaluationUpdateRequestDto dto
    ) {
        PerformanceEvaluation evaluation = getEvaluationEntity(id);

        validatePeriodDates(
                dto.getPeriodStartDate(),
                dto.getPeriodEndDate()
        );

        PerformanceEvaluationMapper.updateEntity(dto, evaluation);

        evaluation.setAverageScore(calculateAverageScore(evaluation));

        PerformanceEvaluation updatedEvaluation =
                evaluationRepository.update(evaluation);

        return PerformanceEvaluationMapper.toResponseDto(updatedEvaluation);
    }

    // DELETE BY ID
    public void deleteEvaluationById(Long id) {

        getEvaluationEntity(id);

        evaluationRepository.deleteById(id);
    }

    // DELETE EVALUATION
    public void deleteEvaluation(Long id) {

        PerformanceEvaluation evaluation = getEvaluationEntity(id);

        evaluationRepository.delete(evaluation);
    }

    // DELETE ALL
    public void deleteAllEvaluations() {

        evaluationRepository.deleteAll();
    }

    // EXISTS BY ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {

        return evaluationRepository.existsById(id);
    }

    // EXISTS BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {

        return evaluationRepository.existsByEmployeeId(employeeId);
    }

    // COUNT ALL EVALUATIONS
    @Transactional(readOnly = true)
    public long countEvaluations() {

        return evaluationRepository.count();
    }

    // COUNT BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public long countByEmployeeId(Long employeeId) {

        return evaluationRepository.countByEmployeeId(employeeId);
    }

    // CALCULATE AVERAGE SCORE
    private BigDecimal calculateAverageScore(
            PerformanceEvaluation evaluation
    ) {
        List<Integer> scores = java.util.Arrays.asList(
                evaluation.getProductivityScore(),
                evaluation.getWorkQualityScore(),
                evaluation.getTeamworkScore(),
                evaluation.getCommunicationScore(),
                evaluation.getResponsibilityScore(),
                evaluation.getProblemSolvingScore(),
                evaluation.getDisciplineScore()
        );

        if (scores.stream().anyMatch(score -> score == null)) {
            throw new BusinessRuleException(
                    "All evaluation scores are required");
        }

        int total = scores.stream()
                .mapToInt(Integer::intValue)
                .sum();

        return BigDecimal.valueOf(total)
                .divide(BigDecimal.valueOf(7), 2, RoundingMode.HALF_UP);
    }


    // VALIDATE DATE RANGE
    private void validateDateRange(
            LocalDate startDate,
            LocalDate endDate
    ) {
        if (startDate == null || endDate == null) {
            throw new BusinessRuleException(
                    "Start date and end date are required");
        }

        if (startDate.isAfter(endDate)) {
            throw new BusinessRuleException(
                    "Start date cannot be after end date");
        }
    }

    // VALIDATE EVALUATION PERIOD DATES
    private void validatePeriodDates(
            LocalDate startDate,
            LocalDate endDate
    ) {
        if (startDate != null && endDate != null
                && startDate.isAfter(endDate)) {
            throw new BusinessRuleException(
                    "Evaluation period start date cannot be after end date");
        }
    }

    // FIND ENTITY OR THROW EXCEPTION
    private PerformanceEvaluation getEvaluationEntity(Long id) {

        return evaluationRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Evaluation not found"));
    }
}
