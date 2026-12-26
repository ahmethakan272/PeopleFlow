package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.dto.response.OnboardingTaskResponseDto;
import org.example.peopleflow.service.OnboardingTaskService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/onboarding-tasks")
public class OnboardingTaskController {

    private final OnboardingTaskService onboardingTaskService;

    public OnboardingTaskController(OnboardingTaskService onboardingTaskService) {
        this.onboardingTaskService = onboardingTaskService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<OnboardingTaskResponseDto> createTask(
            @Valid @RequestBody OnboardingTaskCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(onboardingTaskService.createTask(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getAllTasks() {

        return ResponseEntity.ok(
                onboardingTaskService.getAllTasks()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<OnboardingTaskResponseDto> getTaskById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                onboardingTaskService.getTaskById(id)
        );
    }

    // Get By Employee ID
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByEmployeeId(employeeId)
        );
    }

    // Get By Assigned By ID
    @GetMapping("/assigned-by/{assignedById}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByAssignedById(
            @PathVariable Long assignedById) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByAssignedById(assignedById)
        );
    }

    // Get By Status
    @GetMapping("/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByStatus(status)
        );
    }

    // Get By Type
    @GetMapping("/type")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByType(
            @RequestParam String type) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByType(type)
        );
    }

    // Get By Employee ID And Status
    @GetMapping("/employee/{employeeId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByEmployeeIdAndStatus(
            @PathVariable Long employeeId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByEmployeeIdAndStatus(
                        employeeId, status
                )
        );
    }

    // Get By Due Date
    @GetMapping("/due-date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByDueDate(
            @RequestParam LocalDate dueDate) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByDueDate(dueDate)
        );
    }

    // Get By Due Date Between
    @GetMapping("/due-date/range")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByDueDateBetween(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByDueDateBetween(
                        startDate, endDate
                )
        );
    }

    // Get Overdue Tasks
    @GetMapping("/overdue")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getOverdueTasks(
            @RequestParam LocalDate date) {

        return ResponseEntity.ok(
                onboardingTaskService.getOverdueTasks(date)
        );
    }

    // Get By Employee ID And Type
    @GetMapping("/employee/{employeeId}/type")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<OnboardingTaskResponseDto>> getTasksByEmployeeIdAndType(
            @PathVariable Long employeeId,
            @RequestParam String type) {

        return ResponseEntity.ok(
                onboardingTaskService.getTasksByEmployeeIdAndType(
                        employeeId, type
                )
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<OnboardingTaskResponseDto> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody OnboardingTaskUpdateRequestDto dto) {

        return ResponseEntity.ok(
                onboardingTaskService.updateTask(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {

        onboardingTaskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllTasks() {

        onboardingTaskService.deleteAllTasks();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/{id}/exists")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                onboardingTaskService.existsById(id)
        );
    }

    // Count All
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countTasks() {

        return ResponseEntity.ok(
                onboardingTaskService.countTasks()
        );
    }

    // Count By Employee ID
    @GetMapping("/employee/{employeeId}/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<Long> countTasksByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                onboardingTaskService.countTasksByEmployeeId(employeeId)
        );
    }

    // Count By Employee ID And Status
    @GetMapping("/employee/{employeeId}/count/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<Long> countTasksByEmployeeIdAndStatus(
            @PathVariable Long employeeId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                onboardingTaskService.countTasksByEmployeeIdAndStatus(
                        employeeId, status
                )
        );
    }
}
