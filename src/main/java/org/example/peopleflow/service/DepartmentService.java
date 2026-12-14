package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.example.peopleflow.dto.response.DepartmentResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.DepartmentMapper;
import org.example.peopleflow.repository.DepartmentRepository;
import org.example.peopleflow.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    public DepartmentService(
            DepartmentRepository departmentRepository,
            EmployeeRepository employeeRepository) {

        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
    }

    // CREATE
    public DepartmentResponseDto createDepartment(
            DepartmentCreateRequestDto dto) {

        if (departmentRepository.existsByName(dto.getName())) {
            throw new DuplicateResourceException("Department name already exists");
        }

        Employee manager = null;

        if (dto.getManagerId() != null) {
            manager = employeeRepository.findById(dto.getManagerId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Manager not found"));

            if (departmentRepository.findByManagerId(dto.getManagerId()).isPresent()) {
                throw new DuplicateResourceException(
                        "This employee is already a department manager");
            }
        }

        Department department = DepartmentMapper.toEntity(dto, manager);

        Department savedDepartment = departmentRepository.save(department);

        return DepartmentMapper.toResponseDto(savedDepartment);
    }

    // GET ALL
    @Transactional(readOnly = true)
    public List<DepartmentResponseDto> getAllDepartments() {

        return departmentRepository.findAll()
                .stream()
                .map(DepartmentMapper::toResponseDto)
                .toList();
    }

    // GET BY ID
    @Transactional(readOnly = true)
    public DepartmentResponseDto getDepartmentById(Long id) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Department not found"));

        return DepartmentMapper.toResponseDto(department);
    }

    // GET BY NAME
    @Transactional(readOnly = true)
    public Optional<DepartmentResponseDto> getDepartmentByName(String name) {

        return departmentRepository.findByName(name)
                .map(DepartmentMapper::toResponseDto);
    }

    // GET BY NAME CONTAINING
    @Transactional(readOnly = true)
    public List<DepartmentResponseDto> getDepartmentsByNameContaining(
            String name) {

        return departmentRepository.findByNameContaining(name)
                .stream()
                .map(DepartmentMapper::toResponseDto)
                .toList();
    }

    // GET BY MANAGER ID
    @Transactional(readOnly = true)
    public Optional<DepartmentResponseDto> getDepartmentByManagerId(
            Long managerId) {

        return departmentRepository.findByManagerId(managerId)
                .map(DepartmentMapper::toResponseDto);
    }

    // UPDATE
    public DepartmentResponseDto updateDepartment(
            Long id,
            DepartmentUpdateRequestDto dto) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Department not found"));

        departmentRepository.findByName(dto.getName())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "Department name already exists");
                });

        Employee manager = null;

        if (dto.getManagerId() != null) {

            manager = employeeRepository.findById(dto.getManagerId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Manager not found"));

            departmentRepository.findByManagerId(dto.getManagerId())
                    .filter(existing -> !existing.getId().equals(id))
                    .ifPresent(existing -> {
                        throw new DuplicateResourceException(
                                "This employee is already a department manager");
                    });
        }

        DepartmentMapper.updateEntity(dto, department, manager);

        Department updatedDepartment = departmentRepository.update(department);

        return DepartmentMapper.toResponseDto(updatedDepartment);
    }

    // DELETE BY ID
    public void deleteDepartment(Long id) {

        if (!departmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Department not found");
        }

        departmentRepository.deleteById(id);
    }

    // EXISTS BY ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return departmentRepository.existsById(id);
    }

    // EXISTS BY NAME
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return departmentRepository.existsByName(name);
    }

    // COUNT
    @Transactional(readOnly = true)
    public long countDepartments() {
        return departmentRepository.count();
    }
}
