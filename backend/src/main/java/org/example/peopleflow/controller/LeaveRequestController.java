 package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestRejectionRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.service.LeaveRequestService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/leave-requests")
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;

    public LeaveRequestController(LeaveRequestService leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }

    // CREATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE', 'MANAGER')")
    @PostMapping
    public ResponseEntity<LeaveRequestResponseDto> createLeaveRequest(
            @Valid @RequestBody LeaveRequestCreateRequestDto dto,
            Authentication authentication) {

        LeaveRequestResponseDto response =
                leaveRequestService.createLeaveRequest(dto, authentication);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // FIND MY LEAVE REQUESTS
    @PreAuthorize("hasRole('EMPLOYEE')")
    @GetMapping("/my")
    public ResponseEntity<List<LeaveRequestResponseDto>> getMyLeaveRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.getMyLeaveRequests(authentication.getName())
        );
    }

    // FIND MY LEAVE REQUEST BY ID
    @PreAuthorize("hasRole('EMPLOYEE')")
    @GetMapping("/my/{id}")
    public ResponseEntity<LeaveRequestResponseDto> getMyLeaveRequestById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.getMyLeaveRequestById(
                        authentication.getName(), id)
        );
    }

    // FIND ALL - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping
    public ResponseEntity<List<LeaveRequestResponseDto>> getAllLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.getAllLeaveRequests()
        );
    }

    // MANAGER: SADECE KENDİ DEPARTMANININ İZİN TALEPLERİ
    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/department")
    public ResponseEntity<List<LeaveRequestResponseDto>> getDepartmentLeaveRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.getDepartmentLeaveRequests(authentication)
        );
    }

    // FIND PENDING - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/pending")
    public ResponseEntity<List<LeaveRequestResponseDto>> getPendingLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.getPendingLeaveRequests()
        );
    }

    // FIND BY EMPLOYEE ID AND STATUS - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee/{employeeId}/status/{status}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByEmployeeIdAndStatus(
            @PathVariable Long employeeId,
            @PathVariable LeaveStatus status) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByEmployeeIdAndStatus(
                        employeeId, status)
        );
    }

    // FIND BY EMPLOYEE ID
    // Manager için servis departman kontrolü yapar.
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByEmployeeId(
            @PathVariable Long employeeId,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByEmployeeId(
                        employeeId, authentication)
        );
    }

    // FIND BY EMPLOYEE NUMBER - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/employee-number/{employeeNumber}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByEmployeeNumber(@PathVariable String employeeNumber) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByEmployeeNumber(employeeNumber)
        );
    }

    // FIND BY STATUS - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByStatus(@PathVariable LeaveStatus status) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByStatus(status)
        );
    }

    // FIND BY LEAVE TYPE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/type/{leaveType}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByLeaveType(@PathVariable LeaveType leaveType) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByLeaveType(leaveType)
        );
    }

    // FIND BY DATE RANGE - ADMIN / HR
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/date-range")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByDateRange(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByDateRange(
                        startDate, endDate)
        );
    }

    // FIND BY ID
    // Manager için servis departman kontrolü yapar.
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequestResponseDto> getLeaveRequestById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestById(id, authentication)
        );
    }

    // UPDATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    @PutMapping("/{id}")
    public ResponseEntity<LeaveRequestResponseDto> updateLeaveRequest(
            @PathVariable Long id,
            @Valid @RequestBody LeaveRequestUpdateRequestDto dto,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.updateLeaveRequest(id, dto, authentication)
        );
    }

    // DELETE BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLeaveRequest(@PathVariable Long id) {

        leaveRequestService.deleteLeaveRequestById(id);

        return ResponseEntity.noContent().build();
    }

    // APPROVE
    // Manager için servis departman kontrolü yapar.
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @PatchMapping("/{id}/approve")
    public ResponseEntity<LeaveRequestResponseDto> approveLeaveRequest(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.approveLeaveRequest(id, authentication)
        );
    }

    // REJECT
    // Manager için servis departman kontrolü yapar.
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @PatchMapping("/{id}/reject")
    public ResponseEntity<LeaveRequestResponseDto> rejectLeaveRequest(
            @PathVariable Long id,
            @Valid @RequestBody LeaveRequestRejectionRequestDto dto,
            Authentication authentication) {

        return ResponseEntity.ok(
                leaveRequestService.rejectLeaveRequest(id, dto, authentication)
        );
    }

    // EXISTS BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/employee/{employeeId}")
    public ResponseEntity<Boolean> existsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                leaveRequestService.existsByEmployeeId(employeeId)
        );
    }

    // EXISTS BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                leaveRequestService.existsById(id)
        );
    }

    // COUNT BY STATUS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count/status/{status}")
    public ResponseEntity<Long> countByStatus(
            @PathVariable LeaveStatus status) {

        return ResponseEntity.ok(
                leaveRequestService.countByStatus(status)
        );
    }

    // COUNT
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.countLeaveRequests()
        );
    }
}
