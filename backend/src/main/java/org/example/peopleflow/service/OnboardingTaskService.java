 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.dto.response.OnboardingTaskResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.OnboardingTask;
import org.example.peopleflow.mapper.OnboardingTaskMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.OnboardingTaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class OnboardingTaskService {

    private final OnboardingTaskRepository onboardingTaskRepository;
    private final EmployeeRepository employeeRepository;

    public OnboardingTaskService(
            OnboardingTaskRepository onboardingTaskRepository,
            EmployeeRepository employeeRepository) {
        this.onboardingTaskRepository = onboardingTaskRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public OnboardingTaskResponseDto createTask(
            OnboardingTaskCreateRequestDto dto) {

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee assignedBy = findEmployeeIfPresent(dto.getAssignedById());

        OnboardingTask task =
                OnboardingTaskMapper.toEntity(dto, employee, assignedBy);

        return OnboardingTaskMapper.toResponseDto(
                onboardingTaskRepository.save(task)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getAllTasks() {
        return onboardingTaskRepository.findAll()
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public OnboardingTaskResponseDto getTaskById(Long id) {
        return OnboardingTaskMapper.toResponseDto(findTask(id));
    }

    // Get By Employee ID
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByEmployeeId(
            Long employeeId) {

        return onboardingTaskRepository.findByEmployeeId(employeeId)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Assigned By ID
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByAssignedById(
            Long assignedById) {

        return onboardingTaskRepository.findByAssignedById(assignedById)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Status
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByStatus(String status) {
        return onboardingTaskRepository.findByStatus(status)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Type
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByType(String type) {
        return onboardingTaskRepository.findByType(type)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID And Status
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByEmployeeIdAndStatus(
            Long employeeId,
            String status) {

        return onboardingTaskRepository
                .findByEmployeeIdAndStatus(employeeId, status)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Due Date
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByDueDate(
            LocalDate dueDate) {

        return onboardingTaskRepository.findByDueDate(dueDate)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Due Date Between
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByDueDateBetween(
            LocalDate startDate,
            LocalDate endDate) {

        validateDateRange(startDate, endDate);

        return onboardingTaskRepository
                .findByDueDateBetween(startDate, endDate)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get Overdue Tasks
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getOverdueTasks(LocalDate date) {
        return onboardingTaskRepository.findOverdueTasks(date)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID And Type
    @Transactional(readOnly = true)
    public List<OnboardingTaskResponseDto> getTasksByEmployeeIdAndType(
            Long employeeId,
            String type) {

        return onboardingTaskRepository
                .findByEmployeeIdAndType(employeeId, type)
                .stream()
                .map(OnboardingTaskMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public OnboardingTaskResponseDto updateTask(
            Long id,
            OnboardingTaskUpdateRequestDto dto) {

        OnboardingTask task = findTask(id);

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee assignedBy = findEmployeeIfPresent(dto.getAssignedById());

        OnboardingTaskMapper.updateEntity(
                dto,
                task,
                employee,
                assignedBy
        );

        return OnboardingTaskMapper.toResponseDto(
                onboardingTaskRepository.update(task)
        );
    }

    // Delete By ID
    public void deleteTask(Long id) {
        findTask(id);
        onboardingTaskRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllTasks() {
        onboardingTaskRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return onboardingTaskRepository.existsById(id);
    }

    // Count All
    @Transactional(readOnly = true)
    public long countTasks() {
        return onboardingTaskRepository.count();
    }

    // Count By Employee ID
    @Transactional(readOnly = true)
    public long countTasksByEmployeeId(Long employeeId) {
        return onboardingTaskRepository.countByEmployeeId(employeeId);
    }

    // Count By Employee ID And Status
    @Transactional(readOnly = true)
    public long countTasksByEmployeeIdAndStatus(
            Long employeeId,
            String status) {

        return onboardingTaskRepository
                .countByEmployeeIdAndStatus(employeeId, status);
    }

    // Helper: Find Task
    private OnboardingTask findTask(Long id) {
        return onboardingTaskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Onboarding task not found with ID: " + id
                ));
    }

    // Helper: Find Employee
    private Employee findEmployee(Long employeeId) {
        return employeeRepository.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Employee not found with ID: " + employeeId
                ));
    }

    // Helper: Find Employee If Present
    private Employee findEmployeeIfPresent(Long employeeId) {
        if (employeeId == null) {
            return null;
        }

        return findEmployee(employeeId);
    }

    // Helper: Validate Date Range
    private void validateDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException(
                    "Start date and end date cannot be null."
            );
        }

        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException(
                    "End date cannot be before start date."
            );
        }
    }
}
