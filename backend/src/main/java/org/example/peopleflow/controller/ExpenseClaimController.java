
package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.dto.response.ExpenseClaimResponseDto;
import org.example.peopleflow.service.ExpenseClaimService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/expense-claims")
public class ExpenseClaimController {

    private final ExpenseClaimService expenseClaimService;

    public ExpenseClaimController(ExpenseClaimService expenseClaimService) {
        this.expenseClaimService = expenseClaimService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    public ResponseEntity<ExpenseClaimResponseDto> createExpenseClaim(
            @Valid @RequestBody ExpenseClaimCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(expenseClaimService.createExpenseClaim(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getAllExpenseClaims() {

        return ResponseEntity.ok(
                expenseClaimService.getAllExpenseClaims()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<ExpenseClaimResponseDto> getExpenseClaimById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimById(id)
        );
    }

    // Get By Employee ID
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByEmployeeId(employeeId)
        );
    }

    // Get By Reviewer ID
    @GetMapping("/reviewer/{reviewerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByReviewerId(
            @PathVariable Long reviewerId) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByReviewerId(reviewerId)
        );
    }

    // Get By Status
    @GetMapping("/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByStatus(status)
        );
    }

    // Get By Category
    @GetMapping("/category")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByCategory(
            @RequestParam String category) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByCategory(category)
        );
    }

    // Get By Expense Date
    @GetMapping("/date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByExpenseDate(
            @RequestParam LocalDate expenseDate) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByExpenseDate(expenseDate)
        );
    }

    // Get By Employee ID And Status
    @GetMapping("/employee/{employeeId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<ExpenseClaimResponseDto>> getExpenseClaimsByEmployeeIdAndStatus(
            @PathVariable Long employeeId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                expenseClaimService.getExpenseClaimsByEmployeeIdAndStatus(
                        employeeId, status
                )
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ExpenseClaimResponseDto> updateExpenseClaim(
            @PathVariable Long id,
            @Valid @RequestBody ExpenseClaimUpdateRequestDto dto) {

        return ResponseEntity.ok(
                expenseClaimService.updateExpenseClaim(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteExpenseClaim(
            @PathVariable Long id) {

        expenseClaimService.deleteExpenseClaim(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllExpenseClaims() {

        expenseClaimService.deleteAllExpenseClaims();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/{id}/exists")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                expenseClaimService.existsById(id)
        );
    }

    // Count
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countExpenseClaims() {

        return ResponseEntity.ok(
                expenseClaimService.countExpenseClaims()
        );
    }
}
