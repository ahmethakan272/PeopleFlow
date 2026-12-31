
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.PayrollCreateRequestDto;
import org.example.peopleflow.dto.request.PayrollUpdateRequestDto;
import org.example.peopleflow.dto.response.PayrollResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Payroll;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.PayrollStatus;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.modules.PayrollCalculator;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PayrollRepository;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.PayrollRepositoryImp;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.PayrollService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(
        replace = AutoConfigureTestDatabase.Replace.ANY
)
@Import({
        PayrollService.class,
        PayrollRepositoryImp.class,
        EmployeeRepositoryImp.class,
        UserRepositoryImp.class,
        PayrollCalculator.class
})
class PayrollServiceIntegrationTest {

    @Autowired
    private PayrollService payrollService;

    @Autowired
    private PayrollRepository payrollRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private UserRepository userRepository;

    // HELPERS

    private Employee createEmployee() {
        Employee employee = new Employee();

        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber(
                "EMP-" + unique.substring(0, 8)
        );
        employee.setEmail(
                unique.substring(0, 8) + "@test.com"
        );
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }

    private User createUser() {
        String unique = UUID.randomUUID().toString();

        User user = new User(
                "user-" + unique.substring(0, 8),
                unique.substring(0, 8) + "@test.com",
                "password"
        );

        return userRepository.save(user);
    }

    private PayrollCreateRequestDto createCreateDto(Long employeeId) {
        PayrollCreateRequestDto dto =
                new PayrollCreateRequestDto();

        dto.setGrossSalary(new BigDecimal("30000.00"));
        dto.setBonus(new BigDecimal("2000.00"));
        dto.setOvertimePay(new BigDecimal("1000.00"));
        dto.setAdditionalPayment(new BigDecimal("500.00"));

        dto.setPayrollMonth(6);
        dto.setPayrollYear(2025);
        dto.setPaymentDate(LocalDate.of(2025, 6, 30));
        dto.setDescription("June payroll");
        dto.setEmployeeId(employeeId);

        return dto;
    }

    private PayrollUpdateRequestDto createUpdateDto() {
        PayrollUpdateRequestDto dto =
                new PayrollUpdateRequestDto();

        dto.setGrossSalary(new BigDecimal("40000.00"));
        dto.setBonus(new BigDecimal("3000.00"));
        dto.setOvertimePay(new BigDecimal("1500.00"));
        dto.setAdditionalPayment(new BigDecimal("500.00"));

        dto.setPayrollMonth(7);
        dto.setPayrollYear(2025);
        dto.setPaymentDate(LocalDate.of(2025, 7, 30));
        dto.setDescription("Updated payroll");
        dto.setStatus(PayrollStatus.PENDING);

        return dto;
    }

    private Payroll createPayroll(
            Employee employee,
            int month,
            int year,
            PayrollStatus status) {

        Payroll payroll = new Payroll();

        payroll.setGrossSalary(new BigDecimal("30000.00"));
        payroll.setBonus(new BigDecimal("2000.00"));
        payroll.setOvertimePay(new BigDecimal("1000.00"));
        payroll.setAdditionalPayment(new BigDecimal("500.00"));

        payroll.setPayrollMonth(month);
        payroll.setPayrollYear(year);
        payroll.setPaymentDate(
                LocalDate.of(year, month, 28)
        );
        payroll.setDescription("Test payroll");
        payroll.setStatus(status);
        payroll.setEmployee(employee);

        return payrollRepository.save(payroll);
    }

    // CREATE

    @Test
    void createPayroll_shouldCreatePayrollSuccessfully() {
        Employee employee = createEmployee();

        PayrollResponseDto result =
                payrollService.createPayroll(
                        createCreateDto(employee.getId())
                );

        assertNotNull(result.getId());
        assertEquals(employee.getId(), result.getEmployeeId());
        assertEquals(
                new BigDecimal("25500.00"),
                result.getGrossSalary()
        );
        assertEquals(PayrollStatus.PENDING, result.getStatus());
    }

    @Test
    void createPayroll_shouldThrowWhenEmployeeDoesNotExist() {
        PayrollCreateRequestDto dto = createCreateDto(999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenPayrollAlreadyExists() {
        Employee employee = createEmployee();

        payrollService.createPayroll(
                createCreateDto(employee.getId())
        );

        PayrollCreateRequestDto duplicate =
                createCreateDto(employee.getId());

        assertThrows(
                DuplicateResourceException.class,
                () -> payrollService.createPayroll(duplicate)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenMonthIsInvalid() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setPayrollMonth(13);

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenMonthIsNull() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setPayrollMonth(null);

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenYearIsInvalid() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setPayrollYear(0);

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenGrossSalaryIsNull() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setGrossSalary(null);

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenGrossSalaryIsNegative() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setGrossSalary(new BigDecimal("-100.00"));

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldThrowWhenBonusIsNegative() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setBonus(new BigDecimal("-100.00"));

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.createPayroll(dto)
        );
    }

    @Test
    void createPayroll_shouldTreatNullBonusAsZero() {
        Employee employee = createEmployee();

        PayrollCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setBonus(null);

        PayrollResponseDto result =
                payrollService.createPayroll(dto);

        assertEquals(
                BigDecimal.ZERO,
                result.getBonus()
        );
    }

    // FIND ALL

    @Test
    void getAllPayrolls_shouldReturnAllPayrolls() {
        Employee employee1 = createEmployee();
        Employee employee2 = createEmployee();

        createPayroll(
                employee1, 5, 2025, PayrollStatus.PENDING
        );

        createPayroll(
                employee2, 6, 2025, PayrollStatus.PENDING
        );

        assertEquals(2, payrollService.getAllPayrolls().size());
    }

    @Test
    void getAllPayrolls_shouldReturnEmptyList() {
        assertTrue(payrollService.getAllPayrolls().isEmpty());
    }

    // FIND BY ID

    @Test
    void getPayrollById_shouldReturnPayroll() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollResponseDto result =
                payrollService.getPayrollById(payroll.getId());

        assertEquals(payroll.getId(), result.getId());
    }

    @Test
    void getPayrollById_shouldThrowWhenPayrollDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.getPayrollById(999L)
        );
    }

    // MY PAYROLLS

    @Test
    void getMyPayrolls_shouldReturnUserPayrolls() {
        User user = createUser();

        Employee employee = createEmployee();
        employee.setUser(user);
        employeeRepository.update(employee);

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getMyPayrolls(user.getUsername()).size()
        );
    }

    @Test
    void getMyPayrolls_shouldThrowWhenUserDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.getMyPayrolls("unknown-user")
        );
    }

    @Test
    void getMyPayrolls_shouldThrowWhenEmployeeProfileDoesNotExist() {
        User user = createUser();

        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.getMyPayrolls(user.getUsername())
        );
    }

    @Test
    void getMyPayrollById_shouldReturnOwnPayroll() {
        User user = createUser();

        Employee employee = createEmployee();
        employee.setUser(user);
        employeeRepository.update(employee);

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollResponseDto result =
                payrollService.getMyPayrollById(
                        user.getUsername(),
                        payroll.getId()
                );

        assertEquals(payroll.getId(), result.getId());
    }

    @Test
    void getMyPayrollById_shouldThrowWhenPayrollBelongsToAnotherEmployee() {
        User user = createUser();

        Employee employee = createEmployee();
        employee.setUser(user);
        employeeRepository.update(employee);

        Employee anotherEmployee = createEmployee();

        Payroll payroll = createPayroll(
                anotherEmployee, 5, 2025, PayrollStatus.PENDING
        );

        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.getMyPayrollById(
                        user.getUsername(),
                        payroll.getId()
                )
        );
    }

    // FIND BY EMPLOYEE

    @Test
    void getPayrollsByEmployeeId_shouldReturnEmployeePayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByEmployeeId(
                        employee.getId()
                ).size()
        );
    }

    @Test
    void getPayrollsByEmployeeNumber_shouldReturnMatchingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByEmployeeNumber(
                        employee.getEmployeeNumber()
                ).size()
        );
    }

    // FIND BY STATUS

    @Test
    void getPayrollsByStatus_shouldReturnMatchingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByStatus(
                        PayrollStatus.PENDING
                ).size()
        );
    }

    @Test
    void getPendingPayrolls_shouldReturnPendingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(1, payrollService.getPendingPayrolls().size());
    }

    @Test
    void getPaidPayrolls_shouldReturnPaidPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PAID
        );

        assertEquals(1, payrollService.getPaidPayrolls().size());
    }

    // FIND BY PERIOD

    @Test
    void getPayrollByEmployeeIdAndPeriod_shouldReturnPayroll() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollResponseDto result =
                payrollService.getPayrollByEmployeeIdAndPeriod(
                        employee.getId(), 5, 2025
                );

        assertEquals(payroll.getId(), result.getId());
    }

    @Test
    void getPayrollByEmployeeIdAndPeriod_shouldThrowWhenNotFound() {
        Employee employee = createEmployee();

        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.getPayrollByEmployeeIdAndPeriod(
                        employee.getId(), 5, 2025
                )
        );
    }

    @Test
    void getPayrollsByPeriod_shouldReturnMatchingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByPeriod(5, 2025).size()
        );
    }

    @Test
    void getPayrollsByYear_shouldReturnMatchingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByYear(2025).size()
        );
    }

    @Test
    void getPayrollsByEmployeeIdAndYear_shouldReturnMatchingPayrolls() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertEquals(
                1,
                payrollService.getPayrollsByEmployeeIdAndYear(
                        employee.getId(), 2025
                ).size()
        );
    }

    // UPDATE

    @Test
    void updatePayroll_shouldUpdatePayrollSuccessfully() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollResponseDto result =
                payrollService.updatePayroll(
                        payroll.getId(),
                        createUpdateDto()
                );

        assertEquals(7, result.getPayrollMonth());
        assertEquals(2025, result.getPayrollYear());
        assertEquals(
                new BigDecimal("34000.00"),
                result.getGrossSalary()
        );
        assertEquals(PayrollStatus.PENDING, result.getStatus());
    }

    @Test
    void updatePayroll_shouldThrowWhenPayrollDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.updatePayroll(
                        999L, createUpdateDto()
                )
        );
    }

    @Test
    void updatePayroll_shouldThrowWhenPayrollIsPaid() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PAID
        );

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.updatePayroll(
                        payroll.getId(),
                        createUpdateDto()
                )
        );
    }

    @Test
    void updatePayroll_shouldThrowWhenPeriodIsInvalid() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollUpdateRequestDto dto = createUpdateDto();
        dto.setPayrollMonth(13);

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.updatePayroll(
                        payroll.getId(), dto
                )
        );
    }

    @Test
    void updatePayroll_shouldThrowWhenGrossSalaryIsNegative() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        PayrollUpdateRequestDto dto = createUpdateDto();
        dto.setGrossSalary(new BigDecimal("-100.00"));

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.updatePayroll(
                        payroll.getId(), dto
                )
        );
    }

    @Test
    void updatePayroll_shouldThrowWhenNewPeriodAlreadyExists() {
        Employee employee = createEmployee();

        Payroll first = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        createPayroll(
                employee, 6, 2025, PayrollStatus.PENDING
        );

        PayrollUpdateRequestDto dto = createUpdateDto();
        dto.setPayrollMonth(6);

        assertThrows(
                DuplicateResourceException.class,
                () -> payrollService.updatePayroll(
                        first.getId(), dto
                )
        );
    }

    // DELETE BY ID

    @Test
    void deletePayrollById_shouldDeletePayroll() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        payrollService.deletePayrollById(payroll.getId());

        assertFalse(
                payrollService.existsById(payroll.getId())
        );
    }

    @Test
    void deletePayrollById_shouldThrowWhenPayrollDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.deletePayrollById(999L)
        );
    }

    @Test
    void deletePayrollById_shouldThrowWhenPayrollIsPaid() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PAID
        );

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.deletePayrollById(payroll.getId())
        );
    }

    // DELETE

    @Test
    void deletePayroll_shouldDeletePayroll() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        payrollService.deletePayroll(payroll);

        assertFalse(
                payrollService.existsById(payroll.getId())
        );
    }

    @Test
    void deletePayroll_shouldThrowWhenPayrollIsNull() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.deletePayroll(null)
        );
    }

    @Test
    void deletePayroll_shouldThrowWhenPayrollHasNoId() {
        Payroll payroll = new Payroll();

        assertThrows(
                ResourceNotFoundException.class,
                () -> payrollService.deletePayroll(payroll)
        );
    }

    @Test
    void deletePayroll_shouldThrowWhenPayrollIsPaid() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PAID
        );

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.deletePayroll(payroll)
        );
    }

    // DELETE ALL

    @Test
    void deleteAllPayrolls_shouldDeleteAllPendingPayrolls() {
        Employee employee1 = createEmployee();
        Employee employee2 = createEmployee();

        createPayroll(
                employee1, 5, 2025, PayrollStatus.PENDING
        );

        createPayroll(
                employee2, 6, 2025, PayrollStatus.PENDING
        );

        payrollService.deleteAllPayrolls();

        assertEquals(0, payrollService.countPayrolls());
    }

    @Test
    void deleteAllPayrolls_shouldThrowWhenPaidPayrollExists() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PAID
        );

        assertThrows(
                BusinessRuleException.class,
                () -> payrollService.deleteAllPayrolls()
        );
    }

    // EXISTS

    @Test
    void existsById_shouldReturnTrueWhenPayrollExists() {
        Employee employee = createEmployee();

        Payroll payroll = createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertTrue(payrollService.existsById(payroll.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenPayrollDoesNotExist() {
        assertFalse(payrollService.existsById(999L));
    }

    @Test
    void existsByEmployeeIdAndPeriod_shouldReturnTrueWhenExists() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        assertTrue(
                payrollService.existsByEmployeeIdAndPeriod(
                        employee.getId(), 5, 2025
                )
        );
    }

    @Test
    void existsByEmployeeIdAndPeriod_shouldReturnFalseWhenNotExists() {
        Employee employee = createEmployee();

        assertFalse(
                payrollService.existsByEmployeeIdAndPeriod(
                        employee.getId(), 5, 2025
                )
        );
    }

    // COUNT

    @Test
    void countPayrolls_shouldReturnPayrollCount() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        createPayroll(
                employee, 6, 2025, PayrollStatus.PENDING
        );

        assertEquals(2L, payrollService.countPayrolls());
    }

    @Test
    void countByStatus_shouldReturnMatchingCount() {
        Employee employee = createEmployee();

        createPayroll(
                employee, 5, 2025, PayrollStatus.PENDING
        );

        createPayroll(
                employee, 6, 2025, PayrollStatus.PAID
        );

        assertEquals(
                1L,
                payrollService.countByStatus(PayrollStatus.PAID)
        );
    }
}
