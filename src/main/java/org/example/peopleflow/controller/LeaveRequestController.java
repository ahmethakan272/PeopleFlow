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
    @PostMapping
    public ResponseEntity<LeaveRequestResponseDto> createLeaveRequest(
            @Valid @RequestBody LeaveRequestCreateRequestDto dto) {

        LeaveRequestResponseDto response =
                leaveRequestService.createLeaveRequest(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // FIND ALL
    @GetMapping
    public ResponseEntity<List<LeaveRequestResponseDto>> getAllLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.getAllLeaveRequests()
        );
    }

    // FIND PENDING
    @GetMapping("/pending")
    public ResponseEntity<List<LeaveRequestResponseDto>> getPendingLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.getPendingLeaveRequests()
        );
    }

    // FIND BY EMPLOYEE ID AND STATUS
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
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByEmployeeId(@PathVariable Long employeeId) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByEmployeeId(employeeId)
        );
    }

    // FIND BY EMPLOYEE NUMBER
    @GetMapping("/employee-number/{employeeNumber}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByEmployeeNumber(@PathVariable String employeeNumber) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByEmployeeNumber(employeeNumber)
        );
    }

    // FIND BY STATUS
    @GetMapping("/status/{status}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByStatus(@PathVariable LeaveStatus status) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByStatus(status)
        );
    }

    // FIND BY LEAVE TYPE
    @GetMapping("/type/{leaveType}")
    public ResponseEntity<List<LeaveRequestResponseDto>>
    getLeaveRequestsByLeaveType(@PathVariable LeaveType leaveType) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestsByLeaveType(leaveType)
        );
    }

    // FIND BY DATE RANGE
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
    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequestResponseDto> getLeaveRequestById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                leaveRequestService.getLeaveRequestById(id)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<LeaveRequestResponseDto> updateLeaveRequest(
            @PathVariable Long id,
            @Valid @RequestBody LeaveRequestUpdateRequestDto dto) {

        return ResponseEntity.ok(
                leaveRequestService.updateLeaveRequest(id, dto)
        );
    }

    // DELETE BY ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLeaveRequest(@PathVariable Long id) {

        leaveRequestService.deleteLeaveRequestById(id);

        return ResponseEntity.noContent().build();
    }

    // Approve
    @PatchMapping("/{id}/approve")
    public ResponseEntity<LeaveRequestResponseDto> approveLeaveRequest(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                leaveRequestService.approveLeaveRequest(id)
        );
    }

    // Reject
    @PatchMapping("/{id}/reject")
    public ResponseEntity<LeaveRequestResponseDto> rejectLeaveRequest(
            @PathVariable Long id,
            @Valid @RequestBody LeaveRequestRejectionRequestDto dto
    ) {
        return ResponseEntity.ok(
                leaveRequestService.rejectLeaveRequest(id, dto)
        );
    }


    // EXISTS BY EMPLOYEE ID
    @GetMapping("/exists/employee/{employeeId}")
    public ResponseEntity<Boolean> existsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                leaveRequestService.existsByEmployeeId(employeeId)
        );
    }

    // EXISTS BY ID
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                leaveRequestService.existsById(id)
        );
    }

    // COUNT BY STATUS
    @GetMapping("/count/status/{status}")
    public ResponseEntity<Long> countByStatus(
            @PathVariable LeaveStatus status) {

        return ResponseEntity.ok(
                leaveRequestService.countByStatus(status)
        );
    }

    // COUNT
    @GetMapping("/count")
    public ResponseEntity<Long> countLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.countLeaveRequests()
        );
    }
}
