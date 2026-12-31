
package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.repository.LeaveRequestRepository;
import org.example.peopleflow.repository.impl.LeaveRequestRepositoryImp;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(LeaveRequestRepositoryImp.class)
class LeaveRequestRepositoryTest {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @PersistenceContext
    private EntityManager entityManager;

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        Department department = new Department(
                "Department " + unique,
                "Test Department",
                null
        );

        entityManager.persist(department);

        Employee employee = new Employee();
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);
        employee.setDepartment(department);

        entityManager.persist(employee);

        return employee;
    }

    private LeaveRequest createLeaveRequest(Employee employee) {
        LeaveRequest leaveRequest = new LeaveRequest();

        leaveRequest.setLeaveType(LeaveType.values()[0]);
        leaveRequest.setStartDate(LocalDate.of(2025, 6, 10));
        leaveRequest.setEndDate(LocalDate.of(2025, 6, 15));
        leaveRequest.setReason("Personal reasons");
        leaveRequest.setStatus(LeaveStatus.PENDING);
        leaveRequest.setEmployee(employee);

        return leaveRequest;
    }

    @Test
    void save_shouldSaveLeaveRequest() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = createLeaveRequest(employee);

        LeaveRequest saved = leaveRequestRepository.save(leaveRequest);

        assertNotNull(saved.getId());
        assertEquals(employee.getId(), saved.getEmployee().getId());
        assertEquals(LeaveStatus.PENDING, saved.getStatus());
        assertNotNull(saved.getCreatedAt());
    }

    @Test
    void findAll_shouldReturnAllLeaveRequests() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result = leaveRequestRepository.findAll();

        assertEquals(2, result.size());
    }

    @Test
    void findById_shouldReturnLeaveRequestWhenExists() {
        Employee employee = createEmployee();
        LeaveRequest saved = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        Optional<LeaveRequest> result =
                leaveRequestRepository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        Optional<LeaveRequest> result =
                leaveRequestRepository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByDepartmentId_shouldReturnDepartmentLeaveRequests() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = createLeaveRequest(employee);

        leaveRequestRepository.save(leaveRequest);

        List<LeaveRequest> result =
                leaveRequestRepository.findByDepartmentId(
                        employee.getDepartment().getId()
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByDepartmentId_shouldReturnEmptyWhenNoMatch() {
        Employee employee = createEmployee();

        List<LeaveRequest> result =
                leaveRequestRepository.findByDepartmentId(-1L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByIdAndDepartmentId_shouldReturnMatchingLeaveRequest() {
        Employee employee = createEmployee();
        LeaveRequest saved = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        Optional<LeaveRequest> result =
                leaveRequestRepository.findByIdAndDepartmentId(
                        saved.getId(),
                        employee.getDepartment().getId()
                );

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findByIdAndDepartmentId_shouldReturnEmptyForWrongDepartment() {
        Employee employee = createEmployee();
        LeaveRequest saved = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        Optional<LeaveRequest> result =
                leaveRequestRepository.findByIdAndDepartmentId(
                        saved.getId(),
                        -1L
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByEmployeeId_shouldReturnEmployeeLeaveRequests() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeId(employee.getId());

        assertEquals(1, result.size());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoMatch() {
        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeId(-1L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByEmployeeNumber_shouldReturnMatchingLeaveRequests() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeNumber(
                        employee.getEmployeeNumber()
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByEmployeeNumber_shouldReturnEmptyWhenNoMatch() {
        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeNumber("NOT-EXIST");

        assertTrue(result.isEmpty());
    }

    @Test
    void findByStatus_shouldReturnMatchingLeaveRequests() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByStatus(LeaveStatus.PENDING);

        assertEquals(1, result.size());
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoMatch() {
        List<LeaveRequest> result =
                leaveRequestRepository.findByStatus(LeaveStatus.PENDING);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByLeaveType_shouldReturnMatchingLeaveRequests() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = createLeaveRequest(employee);

        leaveRequestRepository.save(leaveRequest);

        List<LeaveRequest> result =
                leaveRequestRepository.findByLeaveType(
                        leaveRequest.getLeaveType()
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByLeaveType_shouldReturnEmptyWhenNoMatch() {
        List<LeaveRequest> result =
                leaveRequestRepository.findByLeaveType(LeaveType.values()[0]);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnMatchingLeaveRequests() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeIdAndStatus(
                        employee.getId(),
                        LeaveStatus.PENDING
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnEmptyWhenNoMatch() {
        List<LeaveRequest> result =
                leaveRequestRepository.findByEmployeeIdAndStatus(
                        -1L,
                        LeaveStatus.PENDING
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByDateRange_shouldReturnOverlappingLeaveRequests() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByDateRange(
                        LocalDate.of(2025, 6, 12),
                        LocalDate.of(2025, 6, 20)
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByDateRange_shouldReturnEmptyWhenNoOverlap() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findByDateRange(
                        LocalDate.of(2026, 1, 1),
                        LocalDate.of(2026, 1, 10)
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findPendingRequests_shouldReturnPendingLeaveRequests() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        List<LeaveRequest> result =
                leaveRequestRepository.findPendingRequests();

        assertEquals(1, result.size());
        assertEquals(LeaveStatus.PENDING, result.get(0).getStatus());
    }

    @Test
    void findPendingRequests_shouldReturnEmptyWhenNoPendingRequests() {
        List<LeaveRequest> result =
                leaveRequestRepository.findPendingRequests();

        assertTrue(result.isEmpty());
    }

    @Test
    void update_shouldUpdateLeaveRequest() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        leaveRequest.setReason("Updated reason");

        LeaveRequest updated =
                leaveRequestRepository.update(leaveRequest);

        assertEquals("Updated reason", updated.getReason());
    }

    @Test
    void deleteById_shouldDeleteLeaveRequest() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        leaveRequestRepository.deleteById(leaveRequest.getId());

        assertFalse(
                leaveRequestRepository.existsById(leaveRequest.getId())
        );
    }

    @Test
    void deleteById_shouldDoNothingWhenNotExists() {
        assertDoesNotThrow(
                () -> leaveRequestRepository.deleteById(-1L)
        );
    }

    @Test
    void delete_shouldDeleteLeaveRequest() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        leaveRequestRepository.delete(leaveRequest);

        assertFalse(
                leaveRequestRepository.existsById(leaveRequest.getId())
        );
    }

    @Test
    void deleteAll_shouldDeleteAllLeaveRequests() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));
        leaveRequestRepository.save(createLeaveRequest(employee));

        leaveRequestRepository.deleteAll();

        assertEquals(0, leaveRequestRepository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Employee employee = createEmployee();
        LeaveRequest leaveRequest = leaveRequestRepository.save(
                createLeaveRequest(employee)
        );

        assertTrue(
                leaveRequestRepository.existsById(leaveRequest.getId())
        );
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(leaveRequestRepository.existsById(-1L));
    }

    @Test
    void existsByEmployeeId_shouldReturnTrueWhenExists() {
        Employee employee = createEmployee();
        leaveRequestRepository.save(createLeaveRequest(employee));

        assertTrue(
                leaveRequestRepository.existsByEmployeeId(employee.getId())
        );
    }

    @Test
    void existsByEmployeeId_shouldReturnFalseWhenNotExists() {
        assertFalse(leaveRequestRepository.existsByEmployeeId(-1L));
    }

    @Test
    void count_shouldReturnLeaveRequestCount() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));
        leaveRequestRepository.save(createLeaveRequest(employee));

        assertEquals(2, leaveRequestRepository.count());
    }

    @Test
    void countByStatus_shouldReturnMatchingCount() {
        Employee employee = createEmployee();

        leaveRequestRepository.save(createLeaveRequest(employee));
        leaveRequestRepository.save(createLeaveRequest(employee));

        assertEquals(
                2,
                leaveRequestRepository.countByStatus(LeaveStatus.PENDING)
        );
    }

    @Test
    void countByStatus_shouldReturnZeroWhenNoMatch() {
        assertEquals(
                0,
                leaveRequestRepository.countByStatus(LeaveStatus.PENDING)
        );
    }
}
