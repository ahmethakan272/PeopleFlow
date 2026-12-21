
package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.PayrollMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PayrollRepository;
import org.example.peopleflow.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;

@Service
@Transactional
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    public PayrollService(
            PayrollRepository payrollRepository,
            EmployeeRepository employeeRepository,
            UserRepository userRepository) {

        this.payrollRepository = payrollRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }

    // CREATE PAYROLL
    public PayrollResponseDto createPayroll(PayrollCreateRequestDto dto) {

        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        validatePeriod(dto.getPayrollMonth(), dto.getPayrollYear());

        if (payrollRepository.existsByEmployeeIdAndPeriod(
                employee.getId(),
                dto.getPayrollMonth(),
                dto.getPayrollYear())) {

            throw new DuplicateResourceException(
                    "Payroll already exists for this employee and period");
        }

        Payroll payroll = PayrollMapper.toEntity(dto, employee);

        calculatePayroll(payroll);

        Payroll savedPayroll = payrollRepository.save(payroll);

        return PayrollMapper.toResponseDto(savedPayroll);
    }

    // CALCULATE PAYROLL
    private void calculatePayroll(Payroll payroll) {

        BigDecimal grossSalary = requireAmount(
                payroll.getGrossSalary(), "Gross salary");

        BigDecimal bonus = requireNonNegative(
                payroll.getBonus(), "Bonus");

        BigDecimal overtimePay = requireNonNegative(
                payroll.getOvertimePay(), "Overtime pay");

        BigDecimal additionalPayment = requireNonNegative(
                payroll.getAdditionalPayment(), "Additional payment");

        BigDecimal performanceBonus = requireNonNegative(
                payroll.getPerformanceBonus(), "Performance bonus");

        BigDecimal socialSecurityDeduction = requireNonNegative(
                payroll.getSocialSecurityDeduction(), "Social security deduction");

        BigDecimal unemploymentDeduction = requireNonNegative(
                payroll.getUnemploymentDeduction(), "Unemployment deduction");

        BigDecimal incomeTax = requireNonNegative(
                payroll.getIncomeTax(), "Income tax");

        BigDecimal stampTax = requireNonNegative(
                payroll.getStampTax(), "Stamp tax");

        BigDecimal totalIncome = grossSalary
                .add(bonus)
                .add(overtimePay)
                .add(additionalPayment)
                .add(performanceBonus);

        BigDecimal totalDeduction = socialSecurityDeduction
                .add(unemploymentDeduction)
                .add(incomeTax)
                .add(stampTax);

        BigDecimal netSalary = totalIncome.subtract(totalDeduction);

        if (netSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new BusinessRuleException(
                    "Total deductions cannot exceed total income");
        }

        payroll.setGrossSalary(grossSalary);
        payroll.setBonus(bonus);
        payroll.setOvertimePay(overtimePay);
        payroll.setAdditionalPayment(additionalPayment);
        payroll.setPerformanceBonus(performanceBonus);

        payroll.setSocialSecurityDeduction(socialSecurityDeduction);
        payroll.setUnemploymentDeduction(unemploymentDeduction);
        payroll.setIncomeTax(incomeTax);
        payroll.setStampTax(stampTax);

        payroll.setTotalIncome(totalIncome);
        payroll.setTotalDeduction(totalDeduction);
        payroll.setNetSalary(netSalary);
    }

    private BigDecimal zeroIfNull(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    private BigDecimal requireAmount(BigDecimal value, String fieldName) {

        if (value == null) {
            throw new BusinessRuleException(fieldName + " is required");
        }

        if (value.compareTo(BigDecimal.ZERO) < 0) {
            throw new BusinessRuleException(
                    fieldName + " cannot be negative");
        }

        return value;
    }

    private BigDecimal requireNonNegative(
            BigDecimal value,
            String fieldName) {

        return requireAmount(zeroIfNull(value), fieldName);
    }

    private void validatePeriod(Integer month, Integer year) {

        if (month == null || month < 1 || month > 12) {
            throw new BusinessRuleException(
                    "Payroll month must be between 1 and 12");
        }

        if (year == null || year < 1) {
            throw new BusinessRuleException(
                    "Payroll year must be a positive number");
        }
    }

    private void checkNotPaid(Payroll payroll) {

        if (payroll.getStatus() == PayrollStatus.PAID) {
            throw new BusinessRuleException(
                    "Paid payroll cannot be modified or deleted");
        }
    }

    // FIND ALL
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getAllPayrolls() {

        return payrollRepository.findAll()
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND MY PAYROLLS
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getMyPayrolls(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Employee employee = employeeRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee profile not found"));

        return payrollRepository.findByEmployeeId(employee.getId())
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND MY PAYROLL BY ID
    @Transactional(readOnly = true)
    public PayrollResponseDto getMyPayrollById(String username, Long payrollId) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Employee employee = employeeRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee profile not found"));

        Payroll payroll = payrollRepository.findById(payrollId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        if (!Objects.equals(
                payroll.getEmployee().getId(),
                employee.getId())) {

            throw new ResourceNotFoundException("Payroll not found");
        }

        return PayrollMapper.toResponseDto(payroll);
    }

    // FIND BY ID
    @Transactional(readOnly = true)
    public PayrollResponseDto getPayrollById(Long id) {

        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        return PayrollMapper.toResponseDto(payroll);
    }

    // FIND BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByEmployeeId(Long employeeId) {

        return payrollRepository.findByEmployeeId(employeeId)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND BY EMPLOYEE NUMBER
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByEmployeeNumber(
            String employeeNumber) {

        return payrollRepository.findByEmployeeNumber(employeeNumber)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND BY STATUS
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByStatus(PayrollStatus status) {

        return payrollRepository.findByStatus(status)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND BY EMPLOYEE ID AND PERIOD
    @Transactional(readOnly = true)
    public PayrollResponseDto getPayrollByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        Payroll payroll = payrollRepository
                .findByEmployeeIdAndPeriod(
                        employeeId, payrollMonth, payrollYear)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        return PayrollMapper.toResponseDto(payroll);
    }

    // FIND BY PERIOD
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByPeriod(
            Integer payrollMonth,
            Integer payrollYear) {

        return payrollRepository.findByPeriod(payrollMonth, payrollYear)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND BY YEAR
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByYear(Integer payrollYear) {

        return payrollRepository.findByYear(payrollYear)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND BY EMPLOYEE ID AND YEAR
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPayrollsByEmployeeIdAndYear(
            Long employeeId,
            Integer payrollYear) {

        return payrollRepository
                .findByEmployeeIdAndYear(employeeId, payrollYear)
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND PENDING PAYROLLS
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPendingPayrolls() {

        return payrollRepository.findPendingPayrolls()
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // FIND PAID PAYROLLS
    @Transactional(readOnly = true)
    public List<PayrollResponseDto> getPaidPayrolls() {

        return payrollRepository.findPaidPayrolls()
                .stream()
                .map(PayrollMapper::toResponseDto)
                .toList();
    }

    // UPDATE
    public PayrollResponseDto updatePayroll(
            Long id,
            PayrollUpdateRequestDto dto) {

        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        checkNotPaid(payroll);

        validatePeriod(dto.getPayrollMonth(), dto.getPayrollYear());

        boolean periodChanged =
                !Objects.equals(
                        payroll.getPayrollMonth(),
                        dto.getPayrollMonth())
                        || !Objects.equals(
                        payroll.getPayrollYear(),
                        dto.getPayrollYear());

        if (periodChanged && payrollRepository.existsByEmployeeIdAndPeriod(
                payroll.getEmployee().getId(),
                dto.getPayrollMonth(),
                dto.getPayrollYear())) {

            throw new DuplicateResourceException(
                    "Payroll already exists for this employee and period");
        }

        PayrollMapper.updateEntity(dto, payroll);

        calculatePayroll(payroll);

        Payroll updatedPayroll = payrollRepository.update(payroll);

        return PayrollMapper.toResponseDto(updatedPayroll);
    }

    // DELETE BY ID
    public void deletePayrollById(Long id) {

        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        checkNotPaid(payroll);

        payrollRepository.deleteById(id);
    }

    // DELETE
    public void deletePayroll(Payroll payroll) {

        if (payroll == null || payroll.getId() == null) {
            throw new ResourceNotFoundException("Payroll not found");
        }

        Payroll existingPayroll = payrollRepository.findById(payroll.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Payroll not found"));

        checkNotPaid(existingPayroll);

        payrollRepository.delete(existingPayroll);
    }

    // DELETE ALL
    public void deleteAllPayrolls() {
        payrollRepository.deleteAll();
    }

    // EXISTS BY ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return payrollRepository.existsById(id);
    }

    // EXISTS BY EMPLOYEE ID AND PERIOD
    @Transactional(readOnly = true)
    public boolean existsByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        return payrollRepository.existsByEmployeeIdAndPeriod(
                employeeId, payrollMonth, payrollYear);
    }

    // COUNT
    @Transactional(readOnly = true)
    public long countPayrolls() {
        return payrollRepository.count();
    }

    // COUNT BY STATUS
    @Transactional(readOnly = true)
    public long countByStatus(PayrollStatus status) {
        return payrollRepository.countByStatus(status);
    }
}
