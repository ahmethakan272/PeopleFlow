 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
import org.example.peopleflow.dto.response.EmployeeResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.EmployeeMapper;
import org.example.peopleflow.repository.DepartmentRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PositionRepository;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final PositionRepository positionRepository;

    public EmployeeService(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            UserRepository userRepository,
            PositionRepository positionRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.userRepository = userRepository;
        this.positionRepository = positionRepository;
    }

    // CREATE
    public EmployeeResponseDto createEmployee(EmployeeCreateRequestDto dto) {

        if (employeeRepository.existsByNationalId(dto.getNationalId())) {
            throw new DuplicateResourceException("National ID already exists");
        }

        if (employeeRepository.existsByEmployeeNumber(dto.getEmployeeNumber())) {
            throw new DuplicateResourceException("Employee number already exists");
        }

        if (employeeRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Employee email already exists");
        }

        Department department = null;
        User user = null;
        Position position = null;

        if (dto.getDepartmentId() != null) {
            department = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Department not found"));
        }

        if (dto.getUserId() != null) {
            user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("User not found"));
        }

        if (dto.getPositionId() != null) {
            position = positionRepository.findById(dto.getPositionId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Position not found"));
        }

        Employee employee = EmployeeMapper.toEntity(
                dto, department, user, position);

        Employee savedEmployee = employeeRepository.save(employee);

        return EmployeeMapper.toResponseDto(savedEmployee);
    }

    // GET EMPLOYEES BY MANAGER
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByManager(String username) {
        return employeeRepository.findByManagerUsername(username)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET ALL
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getAllEmployees() {
        return employeeRepository.findAll()
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY ID
    @Transactional(readOnly = true)
    public EmployeeResponseDto getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        return EmployeeMapper.toResponseDto(employee);
    }

    // GET BY NATIONAL ID
    @Transactional(readOnly = true)
    public Optional<EmployeeResponseDto> getEmployeeByNationalId(
            String nationalId) {

        return employeeRepository.findByNationalId(nationalId)
                .map(EmployeeMapper::toResponseDto);
    }

    // GET MY PROFILE
    @Transactional(readOnly = true)
    public EmployeeResponseDto getMyProfile(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Employee employee = employeeRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee profile not found"));

        return EmployeeMapper.toResponseDto(employee);
    }

    // GET BY EMPLOYEE NUMBER
    @Transactional(readOnly = true)
    public Optional<EmployeeResponseDto> getEmployeeByEmployeeNumber(
            String employeeNumber) {

        return employeeRepository.findByEmployeeNumber(employeeNumber)
                .map(EmployeeMapper::toResponseDto);
    }

    // GET BY EMAIL
    @Transactional(readOnly = true)
    public Optional<EmployeeResponseDto> getEmployeeByEmail(String email) {

        return employeeRepository.findByEmail(email)
                .map(EmployeeMapper::toResponseDto);
    }

    // GET BY FIRST NAME
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByFirstName(String firstName) {

        return employeeRepository.findByFirstNameContaining(firstName)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY LAST NAME
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByLastName(String lastName) {

        return employeeRepository.findByLastNameContaining(lastName)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY POSITION
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByPosition(String position) {

        return employeeRepository.findByPositionContaining(position)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY STATUS
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByStatus(String status) {

        return employeeRepository.findByStatus(status)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY DEPARTMENT ID
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByDepartmentId(
            Long departmentId) {

        return employeeRepository.findByDepartmentId(departmentId)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY DEPARTMENT NAME
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByDepartmentName(
            String departmentName) {

        return employeeRepository.findByDepartmentName(departmentName)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // GET BY FULL NAME
    @Transactional(readOnly = true)
    public List<EmployeeResponseDto> getEmployeesByFullName(String name) {

        return employeeRepository.findByFullNameContaining(name)
                .stream()
                .map(EmployeeMapper::toResponseDto)
                .toList();
    }

    // UPDATE
    public EmployeeResponseDto updateEmployee(
            Long id,
            EmployeeUpdateRequestDto dto) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        employeeRepository.findByNationalId(dto.getNationalId())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "National ID already exists");
                });

        employeeRepository.findByEmployeeNumber(dto.getEmployeeNumber())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "Employee number already exists");
                });

        employeeRepository.findByEmail(dto.getEmail())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "Employee email already exists");
                });

        Department department = null;
        User user = null;
        Position position = null;

        if (dto.getDepartmentId() != null) {
            department = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Department not found"));
        }

        if (dto.getUserId() != null) {
            user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("User not found"));
        }

        if (dto.getPositionId() != null) {
            position = positionRepository.findById(dto.getPositionId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Position not found"));
        }

        EmployeeMapper.updateEntity(
                dto, employee, department, user, position);

        Employee updatedEmployee = employeeRepository.update(employee);

        return EmployeeMapper.toResponseDto(updatedEmployee);
    }

    // DELETE BY ID
    public void deleteEmployee(Long id) {

        if (!employeeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Employee not found");
        }

        employeeRepository.deleteById(id);
    }

    // EXISTS BY ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return employeeRepository.existsById(id);
    }

    // EXISTS BY NATIONAL ID
    @Transactional(readOnly = true)
    public boolean existsByNationalId(String nationalId) {
        return employeeRepository.existsByNationalId(nationalId);
    }

    // EXISTS BY EMPLOYEE NUMBER
    @Transactional(readOnly = true)
    public boolean existsByEmployeeNumber(String employeeNumber) {
        return employeeRepository.existsByEmployeeNumber(employeeNumber);
    }

    // EXISTS BY EMAIL
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return employeeRepository.existsByEmail(email);
    }

    // COUNT
    @Transactional(readOnly = true)
    public long countEmployees() {
        return employeeRepository.count();
    }
}
