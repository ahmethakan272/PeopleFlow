
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.repository.PayrollRepository;
import org.example.peopleflow.repository.impl.PayrollRepositoryImp;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(PayrollRepositoryImp.class)
class PayrollRepositoryTest {

    @Autowired
    private PayrollRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private Employee createEmployee() {
        Employee employee = new Employee();
        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        entityManager.persist(employee);
        return employee;
    }

    private Payroll createPayroll(Employee employee, int month, int year) {
        Payroll payroll = new Payroll();

        payroll.setGrossSalary(new BigDecimal("30000.00"));
        payroll.setBonus(new BigDecimal("2000.00"));
        payroll.setOvertimePay(new BigDecimal("1000.00"));
        payroll.setAdditionalPayment(new BigDecimal("500.00"));
        payroll.setPayrollMonth(month);
        payroll.setPayrollYear(year);
        payroll.setPaymentDate(LocalDate.of(year, month, 5));
        payroll.setStatus(PayrollStatus.PENDING);
        payroll.setDescription("Test payroll");
        payroll.setEmployee(employee);

        return payroll;
    }

    // SAVE

    @Test
    void save_shouldSavePayroll() {
        Employee employee = createEmployee();
        Payroll payroll = createPayroll(employee, 1, 2025);

        Payroll saved = repository.save(payroll);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals(new BigDecimal("30000.00"), saved.getGrossSalary());
    }

    // FIND ALL

    @Test
    void findAll_shouldReturnAllPayrolls() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));
        repository.save(createPayroll(employee, 2, 2025));

        List<Payroll> payrolls = repository.findAll();

        assertEquals(2, payrolls.size());
    }

    @Test
    void findAll_shouldReturnEmptyListWhenNoPayrollExists() {
        List<Payroll> payrolls = repository.findAll();

        assertTrue(payrolls.isEmpty());
    }

    // FIND BY ID

    @Test
    void findById_shouldReturnPayrollWhenExists() {
        Employee employee = createEmployee();
        Payroll saved = repository.save(createPayroll(employee, 1, 2025));

        Optional<Payroll> result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        Optional<Payroll> result = repository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID

    @Test
    void findByEmployeeId_shouldReturnEmployeePayrolls() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));
        repository.save(createPayroll(employee, 2, 2025));

        List<Payroll> result = repository.findByEmployeeId(employee.getId());

        assertEquals(2, result.size());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoPayrollExists() {
        Employee employee = createEmployee();

        List<Payroll> result = repository.findByEmployeeId(employee.getId());

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE NUMBER

    @Test
    void findByEmployeeNumber_shouldReturnEmployeePayrolls() {
        Employee employee = createEmployee();
        repository.save(createPayroll(employee, 1, 2025));

        List<Payroll> result =
                repository.findByEmployeeNumber(employee.getEmployeeNumber());

        assertEquals(1, result.size());
    }

    @Test
    void findByEmployeeNumber_shouldReturnEmptyWhenNotExists() {
        List<Payroll> result =
                repository.findByEmployeeNumber("UNKNOWN-EMPLOYEE");

        assertTrue(result.isEmpty());
    }

    // FIND BY STATUS

    @Test
    void findByStatus_shouldReturnPayrollsWithGivenStatus() {
        Employee employee = createEmployee();

        Payroll pending = createPayroll(employee, 1, 2025);
        Payroll paid = createPayroll(employee, 2, 2025);
        paid.setStatus(PayrollStatus.PAID);

        repository.save(pending);
        repository.save(paid);

        List<Payroll> result = repository.findByStatus(PayrollStatus.PENDING);

        assertEquals(1, result.size());
        assertEquals(PayrollStatus.PENDING, result.get(0).getStatus());
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoMatchingPayrollExists() {
        Employee employee = createEmployee();
        repository.save(createPayroll(employee, 1, 2025));

        List<Payroll> result = repository.findByStatus(PayrollStatus.CANCELLED);

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID AND PERIOD

    @Test
    void findByEmployeeIdAndPeriod_shouldReturnPayroll() {
        Employee employee = createEmployee();
        repository.save(createPayroll(employee, 3, 2025));

        Optional<Payroll> result =
                repository.findByEmployeeIdAndPeriod(
                        employee.getId(), 3, 2025
                );

        assertTrue(result.isPresent());
        assertEquals(3, result.get().getPayrollMonth());
    }

    @Test
    void findByEmployeeIdAndPeriod_shouldReturnEmptyWhenNotExists() {
        Employee employee = createEmployee();

        Optional<Payroll> result =
                repository.findByEmployeeIdAndPeriod(
                        employee.getId(), 3, 2025
                );

        assertTrue(result.isEmpty());
    }

    // FIND BY PERIOD

    @Test
    void findByPeriod_shouldReturnPayrollsForGivenPeriod() {
        Employee firstEmployee = createEmployee();
        Employee secondEmployee = createEmployee();

        repository.save(createPayroll(firstEmployee, 4, 2025));
        repository.save(createPayroll(secondEmployee, 4, 2025));
        repository.save(createPayroll(firstEmployee, 5, 2025));

        List<Payroll> result = repository.findByPeriod(4, 2025);

        assertEquals(2, result.size());
    }

    @Test
    void findByPeriod_shouldReturnEmptyWhenNoPayrollExists() {
        List<Payroll> result = repository.findByPeriod(12, 2030);

        assertTrue(result.isEmpty());
    }

    // FIND BY YEAR

    @Test
    void findByYear_shouldReturnPayrollsForGivenYear() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));
        repository.save(createPayroll(employee, 2, 2025));
        repository.save(createPayroll(employee, 1, 2026));

        List<Payroll> result = repository.findByYear(2025);

        assertEquals(2, result.size());
    }

    @Test
    void findByYear_shouldReturnEmptyWhenNoPayrollExists() {
        List<Payroll> result = repository.findByYear(2030);

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID AND YEAR

    @Test
    void findByEmployeeIdAndYear_shouldReturnEmployeePayrollsForYear() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));
        repository.save(createPayroll(employee, 2, 2025));
        repository.save(createPayroll(employee, 1, 2026));

        List<Payroll> result =
                repository.findByEmployeeIdAndYear(employee.getId(), 2025);

        assertEquals(2, result.size());
    }

    @Test
    void findByEmployeeIdAndYear_shouldReturnEmptyWhenNoPayrollExists() {
        Employee employee = createEmployee();

        List<Payroll> result =
                repository.findByEmployeeIdAndYear(employee.getId(), 2025);

        assertTrue(result.isEmpty());
    }

    // FIND PENDING PAYROLLS

    @Test
    void findPendingPayrolls_shouldReturnOnlyPendingPayrolls() {
        Employee employee = createEmployee();

        Payroll pending = createPayroll(employee, 1, 2025);
        Payroll paid = createPayroll(employee, 2, 2025);
        paid.setStatus(PayrollStatus.PAID);

        repository.save(pending);
        repository.save(paid);

        List<Payroll> result = repository.findPendingPayrolls();

        assertEquals(1, result.size());
        assertEquals(PayrollStatus.PENDING, result.get(0).getStatus());
    }

    @Test
    void findPendingPayrolls_shouldReturnEmptyWhenNoPendingPayrollExists() {
        Employee employee = createEmployee();

        Payroll paid = createPayroll(employee, 1, 2025);
        paid.setStatus(PayrollStatus.PAID);
        repository.save(paid);

        List<Payroll> result = repository.findPendingPayrolls();

        assertTrue(result.isEmpty());
    }

    // FIND PAID PAYROLLS

    @Test
    void findPaidPayrolls_shouldReturnOnlyPaidPayrolls() {
        Employee employee = createEmployee();

        Payroll paid = createPayroll(employee, 1, 2025);
        paid.setStatus(PayrollStatus.PAID);

        repository.save(paid);
        repository.save(createPayroll(employee, 2, 2025));

        List<Payroll> result = repository.findPaidPayrolls();

        assertEquals(1, result.size());
        assertEquals(PayrollStatus.PAID, result.get(0).getStatus());
    }

    @Test
    void findPaidPayrolls_shouldReturnEmptyWhenNoPaidPayrollExists() {
        Employee employee = createEmployee();
        repository.save(createPayroll(employee, 1, 2025));

        List<Payroll> result = repository.findPaidPayrolls();

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void update_shouldUpdatePayroll() {
        Employee employee = createEmployee();
        Payroll saved = repository.save(createPayroll(employee, 1, 2025));

        saved.setStatus(PayrollStatus.PAID);
        saved.setDescription("Updated payroll");

        Payroll updated = repository.update(saved);

        assertEquals(PayrollStatus.PAID, updated.getStatus());
        assertEquals("Updated payroll", updated.getDescription());
    }

    // DELETE BY ID

    @Test
    void deleteById_shouldDeletePayroll() {
        Employee employee = createEmployee();
        Payroll saved = repository.save(createPayroll(employee, 1, 2025));

        repository.deleteById(saved.getId());

        assertFalse(repository.existsById(saved.getId()));
    }

    // DELETE

    @Test
    void delete_shouldDeletePayroll() {
        Employee employee = createEmployee();
        Payroll saved = repository.save(createPayroll(employee, 1, 2025));

        repository.delete(saved);

        assertFalse(repository.existsById(saved.getId()));
    }

    // DELETE ALL

    @Test
    void deleteAll_shouldDeleteAllPayrolls() {
        Employee firstEmployee = createEmployee();
        Employee secondEmployee = createEmployee();

        repository.save(createPayroll(firstEmployee, 1, 2025));
        repository.save(createPayroll(secondEmployee, 1, 2025));

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenPayrollExists() {
        Employee employee = createEmployee();
        Payroll saved = repository.save(createPayroll(employee, 1, 2025));

        assertTrue(repository.existsById(saved.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenPayrollDoesNotExist() {
        assertFalse(repository.existsById(-1L));
    }

    // EXISTS BY EMPLOYEE ID AND PERIOD

    @Test
    void existsByEmployeeIdAndPeriod_shouldReturnTrueWhenPayrollExists() {
        Employee employee = createEmployee();
        repository.save(createPayroll(employee, 1, 2025));

        assertTrue(repository.existsByEmployeeIdAndPeriod(
                employee.getId(), 1, 2025
        ));
    }

    @Test
    void existsByEmployeeIdAndPeriod_shouldReturnFalseWhenPayrollDoesNotExist() {
        Employee employee = createEmployee();

        assertFalse(repository.existsByEmployeeIdAndPeriod(
                employee.getId(), 1, 2025
        ));
    }

    // COUNT

    @Test
    void count_shouldReturnTotalPayrollCount() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));
        repository.save(createPayroll(employee, 2, 2025));

        assertEquals(2, repository.count());
    }

    // COUNT BY STATUS

    @Test
    void countByStatus_shouldReturnCountForGivenStatus() {
        Employee employee = createEmployee();

        repository.save(createPayroll(employee, 1, 2025));

        Payroll paid = createPayroll(employee, 2, 2025);
        paid.setStatus(PayrollStatus.PAID);
        repository.save(paid);

        assertEquals(1, repository.countByStatus(PayrollStatus.PENDING));
        assertEquals(1, repository.countByStatus(PayrollStatus.PAID));
        assertEquals(0, repository.countByStatus(PayrollStatus.CANCELLED));
    }
}
