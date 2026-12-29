
package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.dto.response.AttendanceResponseDto;
import org.example.peopleflow.service.AttendanceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendances")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    // CREATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    @PostMapping
    public ResponseEntity<AttendanceResponseDto> createAttendance(
            @Valid @RequestBody AttendanceCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(attendanceService.createAttendance(dto));
    }

    // GET ALL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping
    public ResponseEntity<List<AttendanceResponseDto>> getAllAttendances() {
        return ResponseEntity.ok(
                attendanceService.getAllAttendances()
        );
    }

    // GET BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    @GetMapping("/{id}")
    public ResponseEntity<AttendanceResponseDto> getAttendanceById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceById(id)
        );
    }

    // GET BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<AttendanceResponseDto>>
    getAttendancesByEmployeeId(@PathVariable Long employeeId) {

        return ResponseEntity.ok(
                attendanceService.getAttendancesByEmployeeId(employeeId)
        );
    }

    // GET BY WORK DATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/date")
    public ResponseEntity<List<AttendanceResponseDto>>
    getAttendancesByWorkDate(@RequestParam LocalDate workDate) {

        return ResponseEntity.ok(
                attendanceService.getAttendancesByWorkDate(workDate)
        );
    }

    // GET BY EMPLOYEE ID AND WORK DATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}/date")
    public ResponseEntity<AttendanceResponseDto>
    getAttendanceByEmployeeIdAndWorkDate(
            @PathVariable Long employeeId,
            @RequestParam LocalDate workDate) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceByEmployeeIdAndWorkDate(
                        employeeId, workDate
                )
        );
    }

    // GET BY STATUS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/status")
    public ResponseEntity<List<AttendanceResponseDto>>
    getAttendancesByStatus(@RequestParam String status) {

        return ResponseEntity.ok(
                attendanceService.getAttendancesByStatus(status)
        );
    }

    // UPDATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<AttendanceResponseDto> updateAttendance(
            @PathVariable Long id,
            @Valid @RequestBody AttendanceUpdateRequestDto dto) {

        return ResponseEntity.ok(
                attendanceService.updateAttendance(id, dto)
        );
    }

    // DELETE BY ID
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttendance(
            @PathVariable Long id) {

        attendanceService.deleteAttendance(id);
        return ResponseEntity.noContent().build();
    }

    // DELETE ALL
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping
    public ResponseEntity<Void> deleteAllAttendances() {

        attendanceService.deleteAllAttendances();
        return ResponseEntity.noContent().build();
    }

    // EXISTS BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/{id}/exists")
    public ResponseEntity<Boolean> existsById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                attendanceService.existsById(id)
        );
    }

    // COUNT
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countAttendances() {
        return ResponseEntity.ok(
                attendanceService.countAttendances()
        );
    }
}
