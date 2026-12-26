package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.dto.response.RecruitmentResponseDto;
import org.example.peopleflow.service.RecruitmentService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/recruitments")
public class RecruitmentController {

    private final RecruitmentService recruitmentService;

    public RecruitmentController(RecruitmentService recruitmentService) {
        this.recruitmentService = recruitmentService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<RecruitmentResponseDto> createRecruitment(
            @Valid @RequestBody RecruitmentCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(recruitmentService.createRecruitment(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getAllRecruitments() {
        return ResponseEntity.ok(
                recruitmentService.getAllRecruitments()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<RecruitmentResponseDto> getRecruitmentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentById(id)
        );
    }

    // Get By Email
    @GetMapping("/email")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByEmail(
            @RequestParam String email) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByEmail(email)
        );
    }

    // Search By Candidate First Name
    @GetMapping("/search/first-name")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> searchByCandidateFirstName(
            @RequestParam String firstName) {

        return ResponseEntity.ok(
                recruitmentService.searchByCandidateFirstName(firstName)
        );
    }

    // Search By Candidate Last Name
    @GetMapping("/search/last-name")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> searchByCandidateLastName(
            @RequestParam String lastName) {

        return ResponseEntity.ok(
                recruitmentService.searchByCandidateLastName(lastName)
        );
    }

    // Get By Status
    @GetMapping("/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByStatus(status)
        );
    }

    // Get By Position ID
    @GetMapping("/position/{positionId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByPositionId(
            @PathVariable Long positionId) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByPositionId(positionId)
        );
    }

    // Get By Reviewer ID
    @GetMapping("/reviewer/{reviewerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByReviewerId(
            @PathVariable Long reviewerId) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByReviewerId(reviewerId)
        );
    }

    // Get By Application Date
    @GetMapping("/application-date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByApplicationDate(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate applicationDate) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByApplicationDate(applicationDate)
        );
    }

    // Get By Application Date Between
    @GetMapping("/application-date/range")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByApplicationDateBetween(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByApplicationDateBetween(
                        startDate, endDate
                )
        );
    }

    // Get By Interview Date
    @GetMapping("/interview-date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByInterviewDate(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate interviewDate) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByInterviewDate(interviewDate)
        );
    }

    // Get By Status And Position ID
    @GetMapping("/status/{status}/position/{positionId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<List<RecruitmentResponseDto>> getRecruitmentsByStatusAndPositionId(
            @PathVariable String status,
            @PathVariable Long positionId) {

        return ResponseEntity.ok(
                recruitmentService.getRecruitmentsByStatusAndPositionId(
                        status, positionId
                )
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<RecruitmentResponseDto> updateRecruitment(
            @PathVariable Long id,
            @Valid @RequestBody RecruitmentUpdateRequestDto dto) {

        return ResponseEntity.ok(
                recruitmentService.updateRecruitment(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteRecruitment(@PathVariable Long id) {
        recruitmentService.deleteRecruitment(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllRecruitments() {
        recruitmentService.deleteAllRecruitments();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/exists/id/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {
        return ResponseEntity.ok(
                recruitmentService.existsById(id)
        );
    }

    // Exists By Email
    @GetMapping("/exists/email")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsByEmail(
            @RequestParam String email) {

        return ResponseEntity.ok(
                recruitmentService.existsByEmail(email)
        );
    }

    // Count All
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countRecruitments() {
        return ResponseEntity.ok(
                recruitmentService.countRecruitments()
        );
    }

    // Count By Status
    @GetMapping("/count/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countRecruitmentsByStatus(
            @RequestParam String status) {

        return ResponseEntity.ok(
                recruitmentService.countRecruitmentsByStatus(status)
        );
    }
}
