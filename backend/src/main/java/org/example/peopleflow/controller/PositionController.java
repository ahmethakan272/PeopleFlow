
package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import org.example.peopleflow.dto.response.PositionResponseDto;
import org.example.peopleflow.service.PositionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/positions")
public class PositionController {

    private final PositionService positionService;

    public PositionController(PositionService positionService) {
        this.positionService = positionService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<PositionResponseDto> createPosition(
            @Valid @RequestBody PositionCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(positionService.createPosition(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<PositionResponseDto>> getAllPositions() {

        return ResponseEntity.ok(
                positionService.getAllPositions()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<PositionResponseDto> getPositionById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                positionService.getPositionById(id)
        );
    }

    // Get By Title
    @GetMapping("/title")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<PositionResponseDto> getPositionByTitle(
            @RequestParam String title) {

        return ResponseEntity.ok(
                positionService.getPositionByTitle(title)
        );
    }

    // Search By Title
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<PositionResponseDto>> searchByTitle(
            @RequestParam String title) {

        return ResponseEntity.ok(
                positionService.searchByTitle(title)
        );
    }

    // Get By Active Status
    @GetMapping("/active-status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<PositionResponseDto>> getPositionsByActive(
            @RequestParam boolean active) {

        return ResponseEntity.ok(
                positionService.getPositionsByActive(active)
        );
    }

    // Get All Active Positions
    @GetMapping("/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<PositionResponseDto>> getAllActivePositions() {

        return ResponseEntity.ok(
                positionService.getAllActivePositions()
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<PositionResponseDto> updatePosition(
            @PathVariable Long id,
            @Valid @RequestBody PositionUpdateRequestDto dto) {

        return ResponseEntity.ok(
                positionService.updatePosition(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deletePosition(@PathVariable Long id) {

        positionService.deletePosition(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllPositions() {

        positionService.deleteAllPositions();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/{id}/exists")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                positionService.existsById(id)
        );
    }

    // Exists By Title
    @GetMapping("/exists/title")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsByTitle(
            @RequestParam String title) {

        return ResponseEntity.ok(
                positionService.existsByTitle(title)
        );
    }

    // Count All
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countPositions() {

        return ResponseEntity.ok(
                positionService.countPositions()
        );
    }

    // Count By Active Status
    @GetMapping("/count/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countPositionsByActive(
            @RequestParam boolean active) {

        return ResponseEntity.ok(
                positionService.countPositionsByActive(active)
        );
    }

    // Count Employees By Position ID
    @GetMapping("/{positionId}/employee-count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    public ResponseEntity<Long> countEmployeesByPositionId(
            @PathVariable Long positionId) {

        return ResponseEntity.ok(
                positionService.countEmployeesByPositionId(positionId)
        );
    }
}
