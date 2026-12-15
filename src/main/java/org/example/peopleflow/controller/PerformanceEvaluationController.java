package org.example.peopleflow.controller;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.service.PerformanceEvaluationService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/performance-evaluations")
public class PerformanceEvaluationController {

    private final PerformanceEvaluationService evaluationService;

    public PerformanceEvaluationController(
            PerformanceEvaluationService evaluationService
    ) {
        this.evaluationService = evaluationService;
    }

    // Create evaluation
    @PostMapping
    public ResponseEntity<PerformanceEvaluationResponseDto> createEvaluation(
            @Valid @RequestBody PerformanceEvaluationCreateRequestDto dto
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(evaluationService.createEvaluation(dto));
    }

    // Get all evaluations
    @GetMapping
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getAllEvaluations() {
        return ResponseEntity.ok(evaluationService.getAllEvaluations());
    }

    // Get by employee ID
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEmployeeId(employeeId)
        );
    }

    // Get by evaluator ID
    @GetMapping("/evaluator/{evaluatorId}")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEvaluatorId(
            @PathVariable Long evaluatorId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEvaluatorId(evaluatorId)
        );
    }

    // Get by evaluation period
    @GetMapping("/period")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEvaluationPeriod(
            @RequestParam EvaluationPeriod period
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEvaluationPeriod(period)
        );
    }

    // Get by employee ID and evaluation period
    @GetMapping("/employee/{employeeId}/period")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByEmployeeIdAndPeriod(
            @PathVariable Long employeeId,
            @RequestParam EvaluationPeriod period
    ) {
        return ResponseEntity.ok(
                evaluationService.getByEmployeeIdAndPeriod(employeeId, period)
        );
    }

    // Get by evaluation date range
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

    // Get by period dates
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

    // Get by employee ID and evaluation date range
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

    // Get by minimum average score
    @GetMapping("/minimum-score")
    public ResponseEntity<List<PerformanceEvaluationResponseDto>> getByMinimumAverageScore(
            @RequestParam BigDecimal minimumScore
    ) {
        return ResponseEntity.ok(
                evaluationService.getByMinimumAverageScore(minimumScore)
        );
    }

    // Get by ID and employee ID
    @GetMapping("/{id}/employee/{employeeId}")
    public ResponseEntity<PerformanceEvaluationResponseDto> getByIdAndEmployeeId(
            @PathVariable Long id,
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.getByIdAndEmployeeId(id, employeeId)
        );
    }

    // Get by ID
    @GetMapping("/{id}")
    public ResponseEntity<PerformanceEvaluationResponseDto> getEvaluationById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                evaluationService.getEvaluationById(id)
        );
    }

    // Update evaluation
    @PutMapping("/{id}")
    public ResponseEntity<PerformanceEvaluationResponseDto> updateEvaluation(
            @PathVariable Long id,
            @Valid @RequestBody PerformanceEvaluationUpdateRequestDto dto
    ) {
        return ResponseEntity.ok(
                evaluationService.updateEvaluation(id, dto)
        );
    }

    // Delete by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvaluationById(
            @PathVariable Long id
    ) {
        evaluationService.deleteEvaluationById(id);
        return ResponseEntity.noContent().build();
    }

    // Exists by employee ID
    @GetMapping("/exists/employee/{employeeId}")
    public ResponseEntity<Boolean> existsByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.existsByEmployeeId(employeeId)
        );
    }

    // Exists by ID
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                evaluationService.existsById(id)
        );
    }

    // Count by employee ID
    @GetMapping("/count/employee/{employeeId}")
    public ResponseEntity<Long> countByEmployeeId(
            @PathVariable Long employeeId
    ) {
        return ResponseEntity.ok(
                evaluationService.countByEmployeeId(employeeId)
        );
    }

    // Count all evaluations
    @GetMapping("/count")
    public ResponseEntity<Long> countEvaluations() {
        return ResponseEntity.ok(
                evaluationService.countEvaluations()
        );
    }
}
