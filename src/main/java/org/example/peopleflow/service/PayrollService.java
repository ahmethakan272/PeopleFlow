package org.example.peopleflow.service;

import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.repository.PayrollRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class PayrollService {

    private final PayrollRepository payrollRepository;

    public PayrollService(PayrollRepository payrollRepository) {
        this.payrollRepository = payrollRepository;
    }

    // Create

    public Payroll createPayroll(Payroll payroll) {
        return payrollRepository.save(payroll);
    }

    // Read

    @Transactional(readOnly = true)
    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Payroll> getPayrollById(Long id) {
        return payrollRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByEmployeeId(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId);
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByEmployeeNumber(String employeeNumber) {
        return payrollRepository.findByEmployeeNumber(employeeNumber);
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByStatus(PayrollStatus status) {
        return payrollRepository.findByStatus(status);
    }

    @Transactional(readOnly = true)
    public Optional<Payroll> getPayrollByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        return payrollRepository.findByEmployeeIdAndPeriod(
                employeeId, payrollMonth, payrollYear
        );
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByPeriod(
            Integer payrollMonth,
            Integer payrollYear) {

        return payrollRepository.findByPeriod(payrollMonth, payrollYear);
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByYear(Integer payrollYear) {
        return payrollRepository.findByYear(payrollYear);
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPayrollsByEmployeeIdAndYear(
            Long employeeId,
            Integer payrollYear) {

        return payrollRepository.findByEmployeeIdAndYear(
                employeeId, payrollYear
        );
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPendingPayrolls() {
        return payrollRepository.findPendingPayrolls();
    }

    @Transactional(readOnly = true)
    public List<Payroll> getPaidPayrolls() {
        return payrollRepository.findPaidPayrolls();
    }

    // Update

    public Payroll updatePayroll(Payroll payroll) {
        return payrollRepository.update(payroll);
    }

    // Delete

    public void deletePayrollById(Long id) {
        payrollRepository.deleteById(id);
    }

    public void deletePayroll(Payroll payroll) {
        payrollRepository.delete(payroll);
    }

    public void deleteAllPayrolls() {
        payrollRepository.deleteAll();
    }

    // Exists

    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return payrollRepository.existsById(id);
    }

    @Transactional(readOnly = true)
    public boolean existsByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear) {

        return payrollRepository.existsByEmployeeIdAndPeriod(
                employeeId, payrollMonth, payrollYear
        );
    }

    // Count

    @Transactional(readOnly = true)
    public long getPayrollCount() {
        return payrollRepository.count();
    }

    @Transactional(readOnly = true)
    public long getPayrollCountByStatus(PayrollStatus status) {
        return payrollRepository.countByStatus(status);
    }
}
