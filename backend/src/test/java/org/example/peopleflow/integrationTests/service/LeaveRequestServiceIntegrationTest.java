
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestRejectionRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.ForbiddenException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.LeaveRequestRepository;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.LeaveRequestRepositoryImp;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.LeaveRequestService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        LeaveRequestService.class,
        LeaveRequestRepositoryImp.class,
        EmployeeRepositoryImp.class,
        UserRepositoryImp.class
})
class LeaveRequestServiceIntegrationTest {

    @Autowired
    private LeaveRequestService leaveRequestService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @PersistenceContext
    private EntityManager entityManager;

    // EMPLOYEE HELPER

    private User createUser(String username) {
        User user = new User(
                username,
                username + "@test.com",
                "password"
        );

        return userRepository.save(user);
    }

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        User user = createUser("user" + unique.substring(0, 8));

        Employee employee = new Employee();
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(user.getEmail());
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);
        employee.setUser(user);

        return employeeRepository.save(employee);
    }

    private Department createDepartment(Employee manager) {
        Department department = new Department(
                "Department-" + UUID.randomUUID(),
                "Test Department",
                manager
        );

        entityManager.persist(department);

        manager.setDepartment(department);
        employeeRepository.update(manager);

        return department;
    }

    private Employee createEmployeeInDepartment(Department department) {
        Employee employee = createEmployee();
        employee.setDepartment(department);
        return employeeRepository.update(employee);
    }


// UsernamePasswordAuthenticationToken: Spring Security'nin kullanıcının kimlik ve yetki bilgilerini taşıyan nesnesi.
    private Authentication authentication(String username, String role) {
        return new UsernamePasswordAuthenticationToken(
                username,
                "password",
                List.of(new SimpleGrantedAuthority("ROLE_" + role))
        );
    }

    // DTO HELPERS

    private LeaveRequestCreateRequestDto createCreateDto(Long employeeId) {
        LeaveRequestCreateRequestDto dto =
                new LeaveRequestCreateRequestDto();

        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.of(2025, 6, 10));
        dto.setEndDate(LocalDate.of(2025, 6, 15));
        dto.setReason("Annual leave");
        dto.setEmployeeId(employeeId);

        return dto;
    }

    private LeaveRequestUpdateRequestDto createUpdateDto() {
        LeaveRequestUpdateRequestDto dto =
                new LeaveRequestUpdateRequestDto();

        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.of(2025, 7, 10));
        dto.setEndDate(LocalDate.of(2025, 7, 15));
        dto.setReason("Updated leave reason");

        return dto;
    }

    private LeaveRequestRejectionRequestDto createRejectionDto() {
        LeaveRequestRejectionRequestDto dto =
                new LeaveRequestRejectionRequestDto();

        dto.setRejectionReason("Insufficient leave balance");

        return dto;
    }

    private LeaveRequest createLeaveRequest(Employee employee) {
        LeaveRequest leaveRequest = new LeaveRequest();
        leaveRequest.setLeaveType(LeaveType.values()[0]);
        leaveRequest.setStartDate(LocalDate.of(2025, 6, 10));
        leaveRequest.setEndDate(LocalDate.of(2025, 6, 15));
        leaveRequest.setReason("Annual leave");
        leaveRequest.setStatus(LeaveStatus.PENDING);
        leaveRequest.setEmployee(employee);

        return leaveRequestRepository.save(leaveRequest);
    }

    // CREATE

    @Test
    void createLeaveRequest_shouldCreateRequestForAuthenticatedEmployee() {
        Employee employee = createEmployee();

        LeaveRequestResponseDto response =
                leaveRequestService.createLeaveRequest(
                        createCreateDto(employee.getId()),
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                );

        assertNotNull(response.getId());
        assertEquals(employee.getId(), response.getEmployeeId());
        assertEquals(LeaveStatus.PENDING, response.getStatus());
    }

    @Test
    void createLeaveRequest_shouldCreateRequestForSelectedEmployeeAsAdmin() {
        Employee employee = createEmployee();

        LeaveRequestResponseDto response =
                leaveRequestService.createLeaveRequest(
                        createCreateDto(employee.getId()),
                        authentication("admin", "ADMIN")
                );

        assertEquals(employee.getId(), response.getEmployeeId());
    }

    @Test
    void createLeaveRequest_shouldCreateRequestForSelectedEmployeeAsHr() {
        Employee employee = createEmployee();

        LeaveRequestResponseDto response =
                leaveRequestService.createLeaveRequest(
                        createCreateDto(employee.getId()),
                        authentication("hr", "HR")
                );

        assertEquals(employee.getId(), response.getEmployeeId());
    }

    @Test
    void createLeaveRequest_shouldThrowWhenEmployeeDoesNotExistForAdmin() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.createLeaveRequest(
                        createCreateDto(99999L),
                        authentication("admin", "ADMIN")
                )
        );
    }

    @Test
    void createLeaveRequest_shouldThrowWhenUserDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.createLeaveRequest(
                        createCreateDto(1L),
                        authentication("unknown", "EMPLOYEE")
                )
        );
    }

    @Test
    void createLeaveRequest_shouldThrowWhenEmployeeProfileDoesNotExist() {
        User user = createUser("noemployee" + UUID.randomUUID());

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.createLeaveRequest(
                        createCreateDto(1L),
                        authentication(user.getUsername(), "EMPLOYEE")
                )
        );
    }

    @Test
    void createLeaveRequest_shouldThrowWhenStartDateIsAfterEndDate() {
        Employee employee = createEmployee();

        LeaveRequestCreateRequestDto dto =
                createCreateDto(employee.getId());

        dto.setStartDate(LocalDate.of(2025, 7, 20));
        dto.setEndDate(LocalDate.of(2025, 7, 10));

        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.createLeaveRequest(
                        dto,
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                )
        );
    }

    // FIND MY LEAVE REQUESTS

    @Test
    void getMyLeaveRequests_shouldReturnEmployeeRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getMyLeaveRequests(
                        employee.getUser().getUsername()
                );

        assertEquals(1, result.size());
        assertEquals(employee.getId(), result.get(0).getEmployeeId());
    }

    @Test
    void getMyLeaveRequests_shouldReturnEmptyListWhenNoRequestsExist() {
        Employee employee = createEmployee();

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getMyLeaveRequests(
                        employee.getUser().getUsername()
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void getMyLeaveRequests_shouldThrowWhenUserDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getMyLeaveRequests("unknown")
        );
    }

    @Test
    void getMyLeaveRequestById_shouldReturnOwnRequest() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.getMyLeaveRequestById(
                        employee.getUser().getUsername(),
                        request.getId()
                );

        assertEquals(request.getId(), response.getId());
    }

    @Test
    void getMyLeaveRequestById_shouldThrowWhenRequestBelongsToAnotherEmployee() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        LeaveRequest request = createLeaveRequest(anotherEmployee);

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getMyLeaveRequestById(
                        employee.getUser().getUsername(),
                        request.getId()
                )
        );
    }

    @Test
    void getMyLeaveRequestById_shouldThrowWhenRequestDoesNotExist() {
        Employee employee = createEmployee();

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getMyLeaveRequestById(
                        employee.getUser().getUsername(),
                        99999L
                )
        );
    }

    // FIND DEPARTMENT REQUESTS

    @Test
    void getDepartmentLeaveRequests_shouldReturnDepartmentRequests() {
        Employee manager = createEmployee();
        Department department = createDepartment(manager);
        Employee employee = createEmployeeInDepartment(department);

        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getDepartmentLeaveRequests(
                        authentication(manager.getUser().getUsername(), "MANAGER")
                );

        assertEquals(1, result.size());
        assertEquals(employee.getId(), result.get(0).getEmployeeId());
    }

    @Test
    void getDepartmentLeaveRequests_shouldThrowWhenManagerHasNoDepartment() {
        Employee manager = createEmployee();

        assertThrows(
                ForbiddenException.class,
                () -> leaveRequestService.getDepartmentLeaveRequests(
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    @Test
    void getDepartmentLeaveRequests_shouldThrowWhenManagerUserDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getDepartmentLeaveRequests(
                        authentication("unknown", "MANAGER")
                )
        );
    }

    // FIND ALL AND FIND BY ID

    @Test
    void getAllLeaveRequests_shouldReturnAllRequests() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        createLeaveRequest(employee);
        createLeaveRequest(anotherEmployee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getAllLeaveRequests();

        assertEquals(2, result.size());
    }

    @Test
    void getLeaveRequestById_shouldReturnRequestForAdmin() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.getLeaveRequestById(
                        request.getId(),
                        authentication("admin", "ADMIN")
                );

        assertEquals(request.getId(), response.getId());
    }

    @Test
    void getLeaveRequestById_shouldReturnRequestForHr() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.getLeaveRequestById(
                        request.getId(),
                        authentication("hr", "HR")
                );

        assertEquals(request.getId(), response.getId());
    }

    @Test
    void getLeaveRequestById_shouldThrowWhenRequestDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getLeaveRequestById(
                        99999L,
                        authentication("admin", "ADMIN")
                )
        );
    }

    @Test
    void getLeaveRequestById_shouldThrowWhenUserHasNoAuthorizedRole() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        assertThrows(
                ForbiddenException.class,
                () -> leaveRequestService.getLeaveRequestById(
                        request.getId(),
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                )
        );
    }

    @Test
    void getLeaveRequestById_shouldThrowWhenManagerRequestsAnotherDepartment() {
        Employee manager = createEmployee();
        Department managerDepartment = createDepartment(manager);

        Employee anotherManager = createEmployee();
        Department anotherDepartment = createDepartment(anotherManager);

        Employee employee = createEmployeeInDepartment(anotherDepartment);
        LeaveRequest request = createLeaveRequest(employee);

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getLeaveRequestById(
                        request.getId(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    // FIND BY EMPLOYEE ID

    @Test
    void getLeaveRequestsByEmployeeId_shouldReturnEmployeeRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByEmployeeId(
                        employee.getId(),
                        authentication("admin", "ADMIN")
                );

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByEmployeeId_shouldThrowWhenManagerRequestsOutsideDepartment() {
        Employee manager = createEmployee();
        createDepartment(manager);

        Employee anotherEmployee = createEmployee();

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getLeaveRequestsByEmployeeId(
                        anotherEmployee.getId(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    @Test
    void getLeaveRequestsByEmployeeId_shouldThrowWhenManagerRequestsMissingEmployee() {
        Employee manager = createEmployee();
        createDepartment(manager);

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.getLeaveRequestsByEmployeeId(
                        99999L,
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    // SEARCH METHODS

    @Test
    void getLeaveRequestsByEmployeeNumber_shouldReturnMatchingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByEmployeeNumber(
                        employee.getEmployeeNumber()
                );

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByStatus_shouldReturnMatchingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByStatus(LeaveStatus.PENDING);

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByLeaveType_shouldReturnMatchingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByLeaveType(
                        LeaveType.values()[0]
                );

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByEmployeeIdAndStatus_shouldReturnMatchingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByEmployeeIdAndStatus(
                        employee.getId(),
                        LeaveStatus.PENDING
                );

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByDateRange_shouldReturnMatchingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getLeaveRequestsByDateRange(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                );

        assertEquals(1, result.size());
    }

    @Test
    void getLeaveRequestsByDateRange_shouldThrowWhenStartDateIsAfterEndDate() {
        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.getLeaveRequestsByDateRange(
                        LocalDate.of(2025, 7, 20),
                        LocalDate.of(2025, 7, 10)
                )
        );
    }

    @Test
    void getPendingLeaveRequests_shouldReturnPendingRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        List<LeaveRequestResponseDto> result =
                leaveRequestService.getPendingLeaveRequests();

        assertEquals(1, result.size());
        assertEquals(LeaveStatus.PENDING, result.get(0).getStatus());
    }

    // UPDATE

    @Test
    void updateLeaveRequest_shouldUpdateOwnPendingRequest() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.updateLeaveRequest(
                        request.getId(),
                        createUpdateDto(),
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                );

        assertEquals("Updated leave reason", response.getReason());
        assertEquals(
                LocalDate.of(2025, 7, 10),
                response.getStartDate()
        );
    }

    @Test
    void updateLeaveRequest_shouldUpdateRequestAsAdmin() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.updateLeaveRequest(
                        request.getId(),
                        createUpdateDto(),
                        authentication("admin", "ADMIN")
                );

        assertEquals("Updated leave reason", response.getReason());
    }

    @Test
    void updateLeaveRequest_shouldThrowWhenRequestDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.updateLeaveRequest(
                        99999L,
                        createUpdateDto(),
                        authentication("admin", "ADMIN")
                )
        );
    }

    @Test
    void updateLeaveRequest_shouldThrowWhenEmployeeUpdatesAnotherEmployeesRequest() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        LeaveRequest request = createLeaveRequest(anotherEmployee);

        assertThrows(
                ForbiddenException.class,
                () -> leaveRequestService.updateLeaveRequest(
                        request.getId(),
                        createUpdateDto(),
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                )
        );
    }

    @Test
    void updateLeaveRequest_shouldThrowWhenRequestIsNotPending() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);
        request.setStatus(LeaveStatus.APPROVED);
        leaveRequestRepository.update(request);

        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.updateLeaveRequest(
                        request.getId(),
                        createUpdateDto(),
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                )
        );
    }

    @Test
    void updateLeaveRequest_shouldThrowWhenStartDateIsAfterEndDate() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestUpdateRequestDto dto = createUpdateDto();
        dto.setStartDate(LocalDate.of(2025, 8, 20));
        dto.setEndDate(LocalDate.of(2025, 8, 10));

        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.updateLeaveRequest(
                        request.getId(),
                        dto,
                        authentication(employee.getUser().getUsername(), "EMPLOYEE")
                )
        );
    }

    // APPROVE

    @Test
    void approveLeaveRequest_shouldApprovePendingRequestAsAdmin() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.approveLeaveRequest(
                        request.getId(),
                        authentication("admin", "ADMIN")
                );

        assertEquals(LeaveStatus.APPROVED, response.getStatus());
        assertNotNull(response.getReviewedAt());
        assertNull(response.getRejectionReason());
    }

    @Test
    void approveLeaveRequest_shouldApproveDepartmentRequestAsManager() {
        Employee manager = createEmployee();
        Department department = createDepartment(manager);
        Employee employee = createEmployeeInDepartment(department);
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.approveLeaveRequest(
                        request.getId(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                );

        assertEquals(LeaveStatus.APPROVED, response.getStatus());
    }

    @Test
    void approveLeaveRequest_shouldThrowWhenRequestIsNotPending() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);
        request.setStatus(LeaveStatus.REJECTED);
        leaveRequestRepository.update(request);

        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.approveLeaveRequest(
                        request.getId(),
                        authentication("admin", "ADMIN")
                )
        );
    }

    @Test
    void approveLeaveRequest_shouldThrowWhenManagerRequestsOutsideDepartment() {
        Employee manager = createEmployee();
        createDepartment(manager);

        Employee anotherEmployee = createEmployee();
        LeaveRequest request = createLeaveRequest(anotherEmployee);

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.approveLeaveRequest(
                        request.getId(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    // REJECT

    @Test
    void rejectLeaveRequest_shouldRejectPendingRequestAsAdmin() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.rejectLeaveRequest(
                        request.getId(),
                        createRejectionDto(),
                        authentication("admin", "ADMIN")
                );

        assertEquals(LeaveStatus.REJECTED, response.getStatus());
        assertEquals(
                "Insufficient leave balance",
                response.getRejectionReason()
        );
        assertNotNull(response.getReviewedAt());
    }

    @Test
    void rejectLeaveRequest_shouldRejectDepartmentRequestAsManager() {
        Employee manager = createEmployee();
        Department department = createDepartment(manager);
        Employee employee = createEmployeeInDepartment(department);
        LeaveRequest request = createLeaveRequest(employee);

        LeaveRequestResponseDto response =
                leaveRequestService.rejectLeaveRequest(
                        request.getId(),
                        createRejectionDto(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                );

        assertEquals(LeaveStatus.REJECTED, response.getStatus());
    }

    @Test
    void rejectLeaveRequest_shouldThrowWhenRequestIsNotPending() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);
        request.setStatus(LeaveStatus.APPROVED);
        leaveRequestRepository.update(request);

        assertThrows(
                BusinessRuleException.class,
                () -> leaveRequestService.rejectLeaveRequest(
                        request.getId(),
                        createRejectionDto(),
                        authentication("admin", "ADMIN")
                )
        );
    }

    @Test
    void rejectLeaveRequest_shouldThrowWhenManagerRequestsOutsideDepartment() {
        Employee manager = createEmployee();
        createDepartment(manager);

        Employee anotherEmployee = createEmployee();
        LeaveRequest request = createLeaveRequest(anotherEmployee);

        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.rejectLeaveRequest(
                        request.getId(),
                        createRejectionDto(),
                        authentication(manager.getUser().getUsername(), "MANAGER")
                )
        );
    }

    // DELETE

    @Test
    void deleteLeaveRequestById_shouldDeleteExistingRequest() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        leaveRequestService.deleteLeaveRequestById(request.getId());

        assertFalse(leaveRequestService.existsById(request.getId()));
    }

    @Test
    void deleteLeaveRequestById_shouldThrowWhenRequestDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> leaveRequestService.deleteLeaveRequestById(99999L)
        );
    }

    @Test
    void deleteLeaveRequest_shouldDeleteGivenRequest() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        leaveRequestService.deleteLeaveRequest(request);

        assertFalse(leaveRequestService.existsById(request.getId()));
    }

    @Test
    void deleteAllLeaveRequests_shouldDeleteAllRequests() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        createLeaveRequest(employee);
        createLeaveRequest(anotherEmployee);

        leaveRequestService.deleteAllLeaveRequests();

        assertEquals(0, leaveRequestService.countLeaveRequests());
    }

    // EXISTS AND COUNT

    @Test
    void existsById_shouldReturnTrueWhenRequestExists() {
        Employee employee = createEmployee();
        LeaveRequest request = createLeaveRequest(employee);

        assertTrue(leaveRequestService.existsById(request.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenRequestDoesNotExist() {
        assertFalse(leaveRequestService.existsById(99999L));
    }

    @Test
    void existsByEmployeeId_shouldReturnTrueWhenEmployeeHasRequests() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        assertTrue(leaveRequestService.existsByEmployeeId(employee.getId()));
    }

    @Test
    void existsByEmployeeId_shouldReturnFalseWhenEmployeeHasNoRequests() {
        Employee employee = createEmployee();

        assertFalse(leaveRequestService.existsByEmployeeId(employee.getId()));
    }

    @Test
    void countLeaveRequests_shouldReturnTotalCount() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        createLeaveRequest(employee);
        createLeaveRequest(anotherEmployee);

        assertEquals(2, leaveRequestService.countLeaveRequests());
    }

    @Test
    void countByStatus_shouldReturnCountForStatus() {
        Employee employee = createEmployee();
        createLeaveRequest(employee);

        assertEquals(
                1,
                leaveRequestService.countByStatus(LeaveStatus.PENDING)
        );
    }
}
