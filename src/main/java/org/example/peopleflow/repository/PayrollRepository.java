
package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.enums.PayrollStatus;

import java.util.List;
import java.util.Optional;

public interface PayrollRepository {

    Payroll save(Payroll payroll);

    List<Payroll> findAll();

    Optional<Payroll> findById(Long id);

    List<Payroll> findByEmployeeId(Long employeeId);

    List<Payroll> findByEmployeeNumber(String employeeNumber);

    List<Payroll> findByStatus(PayrollStatus status);

    Optional<Payroll> findByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear
    );

    List<Payroll> findByPeriod(
            Integer payrollMonth,
            Integer payrollYear
    );

    List<Payroll> findByYear(Integer payrollYear);

    List<Payroll> findByEmployeeIdAndYear(
            Long employeeId,
            Integer payrollYear
    );

    List<Payroll> findPendingPayrolls();

    List<Payroll> findPaidPayrolls();

    Payroll update(Payroll payroll);

    void deleteById(Long id);

    void delete(Payroll payroll);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByEmployeeIdAndPeriod(
            Long employeeId,
            Integer payrollMonth,
            Integer payrollYear
    );

    long count();

    long countByStatus(PayrollStatus status);
}
