 package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.service.PayrollService;
import org.example.peopleflow.service.PayrollPdfService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payrolls")
public class PayrollController {

    private final PayrollService payrollService;
    private final PayrollPdfService payrollPdfService;

    public PayrollController(
            PayrollService payrollService,
            PayrollPdfService payrollPdfService) {
        this.payrollService = payrollService;
        this.payrollPdfService = payrollPdfService;
    }

    // CREATE PAYROLL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PostMapping
    public ResponseEntity<PayrollResponseDto> createPayroll(
            @Valid @RequestBody PayrollCreateRequestDto dto) {

        PayrollResponseDto response = payrollService.createPayroll(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // FIND ALL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping
    public ResponseEntity<List<PayrollResponseDto>> getAllPayrolls() {
        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    // GET MY PAYROLLS
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER')")
    @GetMapping("/my")
    public ResponseEntity<List<PayrollResponseDto>> getMyPayrolls(
            Authentication authentication) {

        return ResponseEntity.ok(
                payrollService.getMyPayrolls(authentication.getName())
        );
    }

    // GET MY PAYROLL DETAIL
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER')")
    @GetMapping("/my/{id}")
    public ResponseEntity<PayrollResponseDto> getMyPayrollById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                payrollService.getMyPayrollById(authentication.getName(), id)
        );
    }

    // FIND PENDING PAYROLLS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/pending")
    public ResponseEntity<List<PayrollResponseDto>> getPendingPayrolls() {
        return ResponseEntity.ok(payrollService.getPendingPayrolls());
    }

    // FIND PAID PAYROLLS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/paid")
    public ResponseEntity<List<PayrollResponseDto>> getPaidPayrolls() {
        return ResponseEntity.ok(payrollService.getPaidPayrolls());
    }

    // FIND BY EMPLOYEE ID AND PERIOD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee/{employeeId}/period")
    public ResponseEntity<PayrollResponseDto> getPayrollByEmployeeIdAndPeriod(
            @PathVariable Long employeeId,
            @RequestParam Integer month,
            @RequestParam Integer year) {

        return ResponseEntity.ok(
                payrollService.getPayrollByEmployeeIdAndPeriod(
                        employeeId, month, year)
        );
    }

    // FIND BY EMPLOYEE ID AND YEAR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee/{employeeId}/year/{year}")
    public ResponseEntity<List<PayrollResponseDto>>
    getPayrollsByEmployeeIdAndYear(
            @PathVariable Long employeeId,
            @PathVariable Integer year) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByEmployeeIdAndYear(
                        employeeId, year)
        );
    }

    // FIND BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<PayrollResponseDto>> getPayrollsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByEmployeeId(employeeId)
        );
    }

    // FIND BY EMPLOYEE NUMBER
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee-number/{employeeNumber}")
    public ResponseEntity<List<PayrollResponseDto>>
    getPayrollsByEmployeeNumber(@PathVariable String employeeNumber) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByEmployeeNumber(employeeNumber)
        );
    }

    // FIND BY PERIOD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/period")
    public ResponseEntity<List<PayrollResponseDto>> getPayrollsByPeriod(
            @RequestParam Integer month,
            @RequestParam Integer year) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByPeriod(month, year)
        );
    }

    // FIND BY YEAR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/year/{year}")
    public ResponseEntity<List<PayrollResponseDto>> getPayrollsByYear(
            @PathVariable Integer year) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByYear(year)
        );
    }

    // FIND BY STATUS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<PayrollResponseDto>> getPayrollsByStatus(
            @PathVariable PayrollStatus status) {

        return ResponseEntity.ok(
                payrollService.getPayrollsByStatus(status)
        );
    }

    // FIND BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/{id}")
    public ResponseEntity<PayrollResponseDto> getPayrollById(
            @PathVariable Long id) {

        return ResponseEntity.ok(payrollService.getPayrollById(id));
    }

    // UPDATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<PayrollResponseDto> updatePayroll(
            @PathVariable Long id,
            @Valid @RequestBody PayrollUpdateRequestDto dto) {

        return ResponseEntity.ok(payrollService.updatePayroll(id, dto));
    }

    // DELETE BY ID
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayroll(@PathVariable Long id) {

        payrollService.deletePayrollById(id);

        return ResponseEntity.noContent().build();
    }

    // EXISTS BY EMPLOYEE ID AND PERIOD
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/employee/{employeeId}/period")
    public ResponseEntity<Boolean> existsByEmployeeIdAndPeriod(
            @PathVariable Long employeeId,
            @RequestParam Integer month,
            @RequestParam Integer year) {

        return ResponseEntity.ok(
                payrollService.existsByEmployeeIdAndPeriod(
                        employeeId, month, year)
        );
    }

    // EXISTS BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.existsById(id));
    }

    // COUNT BY STATUS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count/status/{status}")
    public ResponseEntity<Long> countByStatus(
            @PathVariable PayrollStatus status) {

        return ResponseEntity.ok(
                payrollService.countByStatus(status)
        );
    }

    // COUNT
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countPayrolls() {
        return ResponseEntity.ok(payrollService.countPayrolls());
    }

    // DOWNLOAD PAYROLL PDF - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPayrollPdf(
            @PathVariable Long id) {

        PayrollResponseDto payroll = payrollService.getPayrollById(id);
        byte[] pdf = payrollPdfService.generatePayrollPdf(payroll);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=payroll-" + id + ".pdf")
                .body(pdf);
    }

    // DOWNLOAD MY PAYROLL PDF - EMPLOYEE / MANAGER
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER')")
    @GetMapping("/my/{id}/pdf")
    public ResponseEntity<byte[]> downloadMyPayrollPdf(
            @PathVariable Long id,
            Authentication authentication) {

        PayrollResponseDto payroll = payrollService.getMyPayrollById(
                authentication.getName(), id);

        byte[] pdf = payrollPdfService.generatePayrollPdf(payroll);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=payroll-" + id + ".pdf")
                .body(pdf);
    }
}
