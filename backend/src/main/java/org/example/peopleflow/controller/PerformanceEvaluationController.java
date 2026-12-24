package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.service.PerformanceEvaluationService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/performance-evaluations")
public class PerformanceEvaluationController {

    private final PerformanceEvaluationService evaluationService;

    public PerformanceEvaluationController(
            PerformanceEvaluationService evaluationService
    ) {
        this.evaluationService = evaluationService;
    }

    // CREATE EVALUATION
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @PostMapping
    public ResponseEntity<PerformanceEvaluationResponseDto> createEvaluation(
            @Valid @RequestBody PerformanceEvaluationCreateRequestDto dto
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(evaluationService.createEvaluation(dto));
    }

    // GET ALL EVALUATIONS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getAllEvaluations() {
        return ResponseEntity.ok(evaluationService.getAllEvaluations());
    }

    // GET MY EVALUATIONS - Employee için
    @PreAuthorize("hasRole('EMPLOYEE')")
    @GetMapping("/my")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getMyEvaluations(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                evaluationService.getMyEvaluations(authentication.getName())
        );
    }

    // GET MY EVALUATION BY ID - Employee only Details İçin
    @PreAuthorize("hasRole('EMPLOYEE')")
    @GetMapping("/my/{id}")
    public ResponseEntity<PerformanceEvaluationResponseDto> getMyEvaluationById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        PerformanceEvaluationResponseDto evaluation =
                evaluationService.getMyEvaluations(authentication.getName())
                        .stream()
                        .filter(item -> item.getId().equals(id))
                        .findFirst()
                        .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Performance evaluation not found."
                        ));

        return ResponseEntity.ok(evaluation);
    }

    // GET BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEmployeeId(employeeId)
        );
    }

    // GET BY EVALUATOR ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/evaluator/{evaluatorId}")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEvaluatorId(
            @PathVariable Long evaluatorId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEvaluatorId(evaluatorId)
        );
    }

    // GET BY EVALUATION PERIOD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/period")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEvaluationPeriod(
            @RequestParam EvaluationPeriod period
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEvaluationPeriod(period)
        );
    }

    // GET BY EMPLOYEE ID AND EVALUATION PERIOD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}/period")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEmployeeIdAndPeriod(
            @PathVariable Long employeeId,
            @RequestParam EvaluationPeriod period
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEmployeeIdAndPeriod(employeeId, period)
        );
    }

    // GET BY EVALUATION DATE RANGE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/date-range")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEvaluationDateBetween(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEvaluationDateBetween(startDate, endDate)
        );
    }

    // GET BY PERIOD DATES
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/period-dates")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByPeriodDates(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {
        return ResponseEntity.ok(
                evaluationService.getByPeriodDates(startDate, endDate)
        );
    }

    // GET BY EMPLOYEE ID AND EVALUATION DATE RANGE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}/date-range")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>>
    getByEmployeeIdAndEvaluationDateBetween(
            @PathVariable Long employeeId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEmployeeIdAndEvaluationDateBetween(
                        employeeId, startDate, endDate
                )
        );
    }

    // GET BY MINIMUM AVERAGE SCORE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/minimum-score")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByMinimumAverageScore(
            @RequestParam BigDecimal minimumScore
    ) {
        return ResponseEntity.ok(
                evaluationService.getByMinimumAverageScore(minimumScore)
        );
    }

    // GET BY ID AND EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/{id}/employee/{employeeId}")
    public ResponseEntity<PerformanceEvaluationResponseDto> getByIdAndEmployeeId(
            @PathVariable Long id,
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByIdAndEmployeeId(id, employeeId)
        );
    }

    // GET BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/{id}")
    public ResponseEntity<PerformanceEvaluationResponseDto> getEvaluationById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                evaluationService.getEvaluationById(id)
        );
    }

    // UPDATE EVALUATION
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<PerformanceEvaluationResponseDto> updateEvaluation(
            @PathVariable Long id,
            @Valid @RequestBody PerformanceEvaluationUpdateRequestDto dto
    ) {
        return ResponseEntity.ok(
                evaluationService.updateEvaluation(id, dto)
        );
    }

    // DELETE BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvaluationById(
            @PathVariable Long id
    ) {
        evaluationService.deleteEvaluationById(id);
        return ResponseEntity.noContent().build();
    }

    // EXISTS BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/employee/{employeeId}")
    public ResponseEntity<Boolean> existsByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.existsByEmployeeId(employeeId)
        );
    }

    // EXISTS BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                evaluationService.existsById(id)
        );
    }

    // COUNT BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count/employee/{employeeId}")
    public ResponseEntity<Long> countByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.countByEmployeeId(employeeId)
        );
    }

    // COUNT ALL EVALUATIONS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countEvaluations() {
        return ResponseEntity.ok(
                evaluationService.countEvaluations()
        );
    }
}
