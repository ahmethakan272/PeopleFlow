 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.ExpenseClaimCreateRequestDto;
import org.example.peopleflow.dto.request.ExpenseClaimUpdateRequestDto;
import org.example.peopleflow.dto.response.ExpenseClaimResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.ExpenseClaim;
import org.example.peopleflow.mapper.ExpenseClaimMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.ExpenseClaimRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ExpenseClaimService {

    private final ExpenseClaimRepository expenseClaimRepository;
    private final EmployeeRepository employeeRepository;

    public ExpenseClaimService(
            ExpenseClaimRepository expenseClaimRepository,
            EmployeeRepository employeeRepository) {
        this.expenseClaimRepository = expenseClaimRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public ExpenseClaimResponseDto createExpenseClaim(
            ExpenseClaimCreateRequestDto dto) {

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee reviewer = findEmployeeIfPresent(dto.getReviewerId());

        ExpenseClaim expenseClaim =
                ExpenseClaimMapper.toEntity(dto, employee, reviewer);

        return ExpenseClaimMapper.toResponseDto(
                expenseClaimRepository.save(expenseClaim)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getAllExpenseClaims() {
        return expenseClaimRepository.findAll()
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public ExpenseClaimResponseDto getExpenseClaimById(Long id) {
        return ExpenseClaimMapper.toResponseDto(findExpenseClaim(id));
    }

    // Get By Employee ID
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByEmployeeId(
            Long employeeId) {

        return expenseClaimRepository.findByEmployeeId(employeeId)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Reviewer ID
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByReviewerId(
            Long reviewerId) {

        return expenseClaimRepository.findByReviewerId(reviewerId)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Status
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByStatus(
            String status) {

        return expenseClaimRepository.findByStatus(status)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Category
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByCategory(
            String category) {

        return expenseClaimRepository.findByCategory(category)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Expense Date
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByExpenseDate(
            LocalDate expenseDate) {

        return expenseClaimRepository.findByExpenseDate(expenseDate)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID And Status
    @Transactional(readOnly = true)
    public List<ExpenseClaimResponseDto> getExpenseClaimsByEmployeeIdAndStatus(
            Long employeeId,
            String status) {

        return expenseClaimRepository
                .findByEmployeeIdAndStatus(employeeId, status)
                .stream()
                .map(ExpenseClaimMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public ExpenseClaimResponseDto updateExpenseClaim(
            Long id,
            ExpenseClaimUpdateRequestDto dto) {

        ExpenseClaim expenseClaim = findExpenseClaim(id);

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee reviewer = findEmployeeIfPresent(dto.getReviewerId());

        ExpenseClaimMapper.updateEntity(
                dto,
                expenseClaim,
                employee,
                reviewer
        );

        return ExpenseClaimMapper.toResponseDto(
                expenseClaimRepository.update(expenseClaim)
        );
    }

    // Delete By ID
    public void deleteExpenseClaim(Long id) {
        ExpenseClaim expenseClaim = findExpenseClaim(id);
        expenseClaimRepository.delete(expenseClaim);
    }

    // Delete All
    public void deleteAllExpenseClaims() {
        expenseClaimRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return expenseClaimRepository.existsById(id);
    }

    // Count
    @Transactional(readOnly = true)
    public long countExpenseClaims() {
        return expenseClaimRepository.count();
    }

    // Helper: Find Expense Claim
    private ExpenseClaim findExpenseClaim(Long id) {
        return expenseClaimRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Expense claim not found with ID: " + id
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
}
