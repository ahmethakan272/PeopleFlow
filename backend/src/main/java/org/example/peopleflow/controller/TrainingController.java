package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.dto.response.TrainingResponseDto;
import org.example.peopleflow.service.TrainingService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/trainings")
public class TrainingController {

    private final TrainingService trainingService;

    public TrainingController(TrainingService trainingService) {
        this.trainingService = trainingService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<TrainingResponseDto> createTraining(
            @Valid @RequestBody TrainingCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(trainingService.createTraining(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getAllTrainings() {
        return ResponseEntity.ok(
                trainingService.getAllTrainings()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<TrainingResponseDto> getTrainingById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                trainingService.getTrainingById(id)
        );
    }

    // Search By Title
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<TrainingResponseDto>> searchByTitle(
            @RequestParam String title) {

        return ResponseEntity.ok(
                trainingService.searchByTitle(title)
        );
    }

    // Get By Employee ID
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER') or " +
            "(hasRole('EMPLOYEE') and @securityService.isCurrentEmployee(#employeeId))")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByEmployeeId(employeeId)
        );
    }

    // Get By Status
    @GetMapping("/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByStatus(status)
        );
    }

    // Get By Provider
    @GetMapping("/provider")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByProvider(
            @RequestParam String provider) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByProvider(provider)
        );
    }

    // Get By Instructor
    @GetMapping("/instructor")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByInstructor(
            @RequestParam String instructor) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByInstructor(instructor)
        );
    }

    // Get By Start Date
    @GetMapping("/start-date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByStartDate(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByStartDate(startDate)
        );
    }

    // Get By Start Date Between
    @GetMapping("/start-date/range")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByStartDateBetween(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByStartDateBetween(
                        startDate, endDate
                )
        );
    }

    // Get By Employee ID And Status
    @GetMapping("/employee/{employeeId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER') or " +
            "(hasRole('EMPLOYEE') and @securityService.isCurrentEmployee(#employeeId))")
    public ResponseEntity<List<TrainingResponseDto>> getTrainingsByEmployeeIdAndStatus(
            @PathVariable Long employeeId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                trainingService.getTrainingsByEmployeeIdAndStatus(
                        employeeId, status
                )
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<TrainingResponseDto> updateTraining(
            @PathVariable Long id,
            @Valid @RequestBody TrainingUpdateRequestDto dto) {

        return ResponseEntity.ok(
                trainingService.updateTraining(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTraining(@PathVariable Long id) {
        trainingService.deleteTraining(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllTrainings() {
        trainingService.deleteAllTrainings();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/exists/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {
        return ResponseEntity.ok(
                trainingService.existsById(id)
        );
    }

    // Count All
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countTrainings() {
        return ResponseEntity.ok(
                trainingService.countTrainings()
        );
    }

    // Count By Employee ID
    @GetMapping("/count/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER') or " +
            "(hasRole('EMPLOYEE') and @securityService.isCurrentEmployee(#employeeId))")
    public ResponseEntity<Long> countTrainingsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                trainingService.countTrainingsByEmployeeId(employeeId)
        );
    }

    // Count By Status
    @GetMapping("/count/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countTrainingsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                trainingService.countTrainingsByStatus(status)
        );
    }
}
