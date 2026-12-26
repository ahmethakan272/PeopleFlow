package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.example.peopleflow.dto.response.HolidayResponseDto;
import org.example.peopleflow.service.HolidayService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/holidays")
public class HolidayController {

    private final HolidayService holidayService;

    public HolidayController(HolidayService holidayService) {
        this.holidayService = holidayService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<HolidayResponseDto> createHoliday(
            @Valid @RequestBody HolidayCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(holidayService.createHoliday(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> getAllHolidays() {

        return ResponseEntity.ok(
                holidayService.getAllHolidays()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<HolidayResponseDto> getHolidayById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                holidayService.getHolidayById(id)
        );
    }

    // Search By Name
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> searchByName(
            @RequestParam String name) {

        return ResponseEntity.ok(
                holidayService.searchByName(name)
        );
    }

    // Get By Start Date Between
    @GetMapping("/start-date")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> getHolidaysByStartDateBetween(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {

        return ResponseEntity.ok(
                holidayService.getHolidaysByStartDateBetween(
                        startDate, endDate
                )
        );
    }

    // Get By Date Range
    @GetMapping("/date-range")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> getHolidaysByDateRange(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {

        return ResponseEntity.ok(
                holidayService.getHolidaysByDateRange(
                        startDate, endDate
                )
        );
    }

    // Get By Official Holiday
    @GetMapping("/official")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> getHolidaysByOfficialHoliday(
            @RequestParam boolean officialHoliday) {

        return ResponseEntity.ok(
                holidayService.getHolidaysByOfficialHoliday(officialHoliday)
        );
    }

    // Get By Active
    @GetMapping("/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<HolidayResponseDto>> getHolidaysByActive(
            @RequestParam boolean active) {

        return ResponseEntity.ok(
                holidayService.getHolidaysByActive(active)
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<HolidayResponseDto> updateHoliday(
            @PathVariable Long id,
            @Valid @RequestBody HolidayUpdateRequestDto dto) {

        return ResponseEntity.ok(
                holidayService.updateHoliday(id, dto)
        );
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteHoliday(
            @PathVariable Long id) {

        holidayService.deleteHoliday(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteAllHolidays() {

        holidayService.deleteAllHolidays();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/{id}/exists")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                holidayService.existsById(id)
        );
    }

    // Count
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countHolidays() {

        return ResponseEntity.ok(
                holidayService.countHolidays()
        );
    }
}
