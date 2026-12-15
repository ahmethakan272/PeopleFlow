package org.example.peopleflow.controller;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.example.peopleflow.dto.response.DepartmentResponseDto;
import org.example.peopleflow.service.DepartmentService;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<DepartmentResponseDto> createDepartment(
            @Valid @RequestBody DepartmentCreateRequestDto dto) {

        DepartmentResponseDto response =
                departmentService.createDepartment(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<DepartmentResponseDto>> getAllDepartments() {

        return ResponseEntity.ok(
                departmentService.getAllDepartments()
        );
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<DepartmentResponseDto> getDepartmentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                departmentService.getDepartmentById(id)
        );
    }

    // GET BY NAME
    @GetMapping("/name/{name}")
    public ResponseEntity<DepartmentResponseDto> getDepartmentByName(
            @PathVariable String name) {

        return departmentService.getDepartmentByName(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET BY NAME CONTAINING
    @GetMapping("/search")
    public ResponseEntity<List<DepartmentResponseDto>> searchDepartments(
            @RequestParam String name) {

        return ResponseEntity.ok(
                departmentService.getDepartmentsByNameContaining(name)
        );
    }

    // GET BY MANAGER ID
    @GetMapping("/manager/{managerId}")
    public ResponseEntity<DepartmentResponseDto> getDepartmentByManagerId(
            @PathVariable Long managerId) {

        return departmentService.getDepartmentByManagerId(managerId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<DepartmentResponseDto> updateDepartment(
            @PathVariable Long id,
            @Valid @RequestBody DepartmentUpdateRequestDto dto) {

        return ResponseEntity.ok(
                departmentService.updateDepartment(id, dto)
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDepartment(
            @PathVariable Long id) {

        departmentService.deleteDepartment(id);

        return ResponseEntity.noContent().build();
    }

    // COUNT
    @GetMapping("/count")
    public ResponseEntity<Long> countDepartments() {
        return ResponseEntity.ok(
                departmentService.countDepartments()
        );
    }
}
