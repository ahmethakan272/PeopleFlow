package org.example.peopleflow.controller;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
import org.example.peopleflow.dto.response.EmployeeResponseDto;
import org.example.peopleflow.service.EmployeeService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // CREATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PostMapping
    public ResponseEntity<EmployeeResponseDto> createEmployee(
            @Valid @RequestBody EmployeeCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(employeeService.createEmployee(dto));
    }

    // GET ALL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping
    public ResponseEntity<List<EmployeeResponseDto>> getAllEmployees() {

        return ResponseEntity.ok(
                employeeService.getAllEmployees()
        );
    }

    // GET MY PROFILE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    @GetMapping("/me")
    public ResponseEntity<EmployeeResponseDto> getMyProfile(
            Authentication authentication) {

        return ResponseEntity.ok(
                employeeService.getMyProfile(authentication.getName())
        );
    }

    // GET BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponseDto> getEmployeeById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                employeeService.getEmployeeById(id)
        );
    }

    // GET BY NATIONAL ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/national-id/{nationalId}")
    public ResponseEntity<EmployeeResponseDto> getEmployeeByNationalId(
            @PathVariable String nationalId) {

        return employeeService.getEmployeeByNationalId(nationalId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET BY EMPLOYEE NUMBER
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/number/{employeeNumber}")
    public ResponseEntity<EmployeeResponseDto> getEmployeeByEmployeeNumber(
            @PathVariable String employeeNumber) {

        return employeeService.getEmployeeByEmployeeNumber(employeeNumber)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET BY EMAIL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/email/{email}")
    public ResponseEntity<EmployeeResponseDto> getEmployeeByEmail(
            @PathVariable String email) {

        return employeeService.getEmployeeByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // SEARCH BY FIRST NAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/search/first-name")
    public ResponseEntity<List<EmployeeResponseDto>> searchByFirstName(
            @RequestParam String name) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByFirstName(name)
        );
    }

    // SEARCH BY LAST NAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/search/last-name")
    public ResponseEntity<List<EmployeeResponseDto>> searchByLastName(
            @RequestParam String name) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByLastName(name)
        );
    }

    // SEARCH BY POSITION
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/search/position")
    public ResponseEntity<List<EmployeeResponseDto>> searchByPosition(
            @RequestParam String position) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByPosition(position)
        );
    }

    // GET BY STATUS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<EmployeeResponseDto>> getEmployeesByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByStatus(status)
        );
    }

    // GET BY DEPARTMENT ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<EmployeeResponseDto>> getEmployeesByDepartmentId(
            @PathVariable Long departmentId) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByDepartmentId(departmentId)
        );
    }

    // GET BY DEPARTMENT NAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/department-name/{departmentName}")
    public ResponseEntity<List<EmployeeResponseDto>> getEmployeesByDepartmentName(
            @PathVariable String departmentName) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByDepartmentName(departmentName)
        );
    }


    // manager ın çalışanlarını getirir
    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/manager")
    public ResponseEntity<List<EmployeeResponseDto>> getEmployeesByManager(
            Authentication authentication) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByManager(authentication.getName())
        );
    }


    // SEARCH BY FULL NAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/search/full-name")
    public ResponseEntity<List<EmployeeResponseDto>> searchByFullName(
            @RequestParam String name) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByFullName(name)
        );
    }

    // UPDATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponseDto> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeUpdateRequestDto dto) {

        return ResponseEntity.ok(
                employeeService.updateEmployee(id, dto)
        );
    }

    // DELETE
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.noContent().build();
    }

    // COUNT
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countEmployees() {

        return ResponseEntity.ok(
                employeeService.countEmployees()
        );
    }
}
