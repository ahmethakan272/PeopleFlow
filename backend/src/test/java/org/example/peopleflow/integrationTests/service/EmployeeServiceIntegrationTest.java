
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
import org.example.peopleflow.dto.response.EmployeeResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.repository.DepartmentRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PositionRepository;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.DepartmentRepositoryImp;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.PositionRepositoryImp;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.EmployeeService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        EmployeeService.class,
        EmployeeRepositoryImp.class,
        DepartmentRepositoryImp.class,
        UserRepositoryImp.class,
        PositionRepositoryImp.class
})
class EmployeeServiceIntegrationTest {

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PositionRepository positionRepository;

    // CREATE

    @Test
    void createEmployee_shouldCreateEmployee() {
        EmployeeCreateRequestDto dto = createEmployeeDto();

        EmployeeResponseDto result =
                employeeService.createEmployee(dto);

        assertNotNull(result.getId());
        assertEquals(dto.getFirstName(), result.getFirstName());
        assertEquals(dto.getLastName(), result.getLastName());
        assertEquals(dto.getEmail(), result.getEmail());
    }

    @Test
    void createEmployee_shouldCreateEmployeeWithDepartmentUserAndPosition() {
        Department department = createDepartment();
        User user = createUser();
        Position position = createPosition();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setDepartmentId(department.getId());
        dto.setUserId(user.getId());
        dto.setPositionId(position.getId());

        EmployeeResponseDto result =
                employeeService.createEmployee(dto);

        assertEquals(department.getId(), result.getDepartmentId());
        assertEquals(user.getId(), result.getUserId());
        assertEquals(position.getId(), result.getPositionId());
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenNationalIdExists() {
        EmployeeResponseDto created =
                createEmployee();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setNationalId(created.getNationalId());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenEmployeeNumberExists() {
        EmployeeResponseDto created =
                createEmployee();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setEmployeeNumber(created.getEmployeeNumber());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenEmailExists() {
        EmployeeResponseDto created =
                createEmployee();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setEmail(created.getEmail());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenDepartmentDoesNotExist() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setDepartmentId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenUserDoesNotExist() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setUserId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    @Test
    void createEmployee_shouldThrowExceptionWhenPositionDoesNotExist() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setPositionId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.createEmployee(dto)
        );
    }

    // GET EMPLOYEES BY MANAGER

    @Test
    void getEmployeesByManager_shouldReturnEmployees() {
        var result = employeeService.getEmployeesByManager("unknown");

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    // GET ALL

    @Test
    void getAllEmployees_shouldReturnEmployees() {
        createEmployee();
        createEmployee();

        assertEquals(2, employeeService.getAllEmployees().size());
    }

    // GET BY ID

    @Test
    void getEmployeeById_shouldReturnEmployee() {
        EmployeeResponseDto created = createEmployee();

        EmployeeResponseDto result =
                employeeService.getEmployeeById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals(created.getEmail(), result.getEmail());
    }

    @Test
    void getEmployeeById_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.getEmployeeById(99999L)
        );
    }

    // GET BY NATIONAL ID

    @Test
    void getEmployeeByNationalId_shouldReturnEmployee() {
        EmployeeResponseDto created = createEmployee();

        var result =
                employeeService.getEmployeeByNationalId(
                        created.getNationalId());

        assertTrue(result.isPresent());
        assertEquals(created.getId(), result.get().getId());
    }

    @Test
    void getEmployeeByNationalId_shouldReturnEmptyWhenNotFound() {
        var result =
                employeeService.getEmployeeByNationalId("99999999999");

        assertTrue(result.isEmpty());
    }

    // GET MY PROFILE

    @Test
    void getMyProfile_shouldReturnEmployeeProfile() {
        User user = createUser();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setUserId(user.getId());

        EmployeeResponseDto created =
                employeeService.createEmployee(dto);

        EmployeeResponseDto result =
                employeeService.getMyProfile(user.getUsername());

        assertEquals(created.getId(), result.getId());
        assertEquals(user.getId(), result.getUserId());
    }

    @Test
    void getMyProfile_shouldThrowExceptionWhenUserDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.getMyProfile("unknown")
        );
    }

    @Test
    void getMyProfile_shouldThrowExceptionWhenEmployeeProfileDoesNotExist() {
        User user = createUser();

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.getMyProfile(user.getUsername())
        );
    }

    // GET BY EMPLOYEE NUMBER

    @Test
    void getEmployeeByEmployeeNumber_shouldReturnEmployee() {
        EmployeeResponseDto created = createEmployee();

        var result =
                employeeService.getEmployeeByEmployeeNumber(
                        created.getEmployeeNumber());

        assertTrue(result.isPresent());
        assertEquals(created.getId(), result.get().getId());
    }

    @Test
    void getEmployeeByEmployeeNumber_shouldReturnEmptyWhenNotFound() {
        var result =
                employeeService.getEmployeeByEmployeeNumber("UNKNOWN");

        assertTrue(result.isEmpty());
    }

    // GET BY EMAIL

    @Test
    void getEmployeeByEmail_shouldReturnEmployee() {
        EmployeeResponseDto created = createEmployee();

        var result =
                employeeService.getEmployeeByEmail(created.getEmail());

        assertTrue(result.isPresent());
        assertEquals(created.getId(), result.get().getId());
    }

    @Test
    void getEmployeeByEmail_shouldReturnEmptyWhenNotFound() {
        var result =
                employeeService.getEmployeeByEmail("unknown@test.com");

        assertTrue(result.isEmpty());
    }

    // GET BY FIRST NAME

    @Test
    void getEmployeesByFirstName_shouldReturnMatchingEmployees() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setFirstName("Mehmet");
        employeeService.createEmployee(dto);

        var result = employeeService.getEmployeesByFirstName("Mehmet");

        assertEquals(1, result.size());
        assertEquals("Mehmet", result.get(0).getFirstName());
    }

    // GET BY LAST NAME

    @Test
    void getEmployeesByLastName_shouldReturnMatchingEmployees() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setLastName("Demir");
        employeeService.createEmployee(dto);

        var result = employeeService.getEmployeesByLastName("Demir");

        assertEquals(1, result.size());
        assertEquals("Demir", result.get(0).getLastName());
    }

    // GET BY POSITION

    @Test
    void getEmployeesByPosition_shouldReturnMatchingEmployees() {
        Position position = createPosition();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setPositionId(position.getId());
        employeeService.createEmployee(dto);

        var result =
                employeeService.getEmployeesByPosition(position.getTitle());

        assertEquals(1, result.size());
    }

    // GET BY STATUS

    @Test
    void getEmployeesByStatus_shouldReturnMatchingEmployees() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setStatus(EmployeeStatus.ACTIVE);
        employeeService.createEmployee(dto);

        var result = employeeService.getEmployeesByStatus("ACTIVE");

        assertEquals(1, result.size());
        assertEquals(EmployeeStatus.ACTIVE, result.get(0).getStatus());
    }

    // GET BY DEPARTMENT ID

    @Test
    void getEmployeesByDepartmentId_shouldReturnEmployees() {
        Department department = createDepartment();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setDepartmentId(department.getId());
        employeeService.createEmployee(dto);

        var result =
                employeeService.getEmployeesByDepartmentId(
                        department.getId());

        assertEquals(1, result.size());
        assertEquals(department.getId(), result.get(0).getDepartmentId());
    }

    // GET BY DEPARTMENT NAME

    @Test
    void getEmployeesByDepartmentName_shouldReturnEmployees() {
        Department department = createDepartment();

        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setDepartmentId(department.getId());
        employeeService.createEmployee(dto);

        var result =
                employeeService.getEmployeesByDepartmentName(
                        department.getName());

        assertEquals(1, result.size());
    }

    // GET BY FULL NAME

    @Test
    void getEmployeesByFullName_shouldReturnMatchingEmployees() {
        EmployeeCreateRequestDto dto = createEmployeeDto();
        dto.setFirstName("Ahmet");
        dto.setLastName("Yılmaz");
        employeeService.createEmployee(dto);

        var result = employeeService.getEmployeesByFullName("Ahmet Yılmaz");

        assertEquals(1, result.size());
    }

    // UPDATE

    @Test
    void updateEmployee_shouldUpdateEmployee() {
        EmployeeResponseDto created = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(created);

        dto.setFirstName("Updated");
        dto.setLastName("Employee");

        EmployeeResponseDto result =
                employeeService.updateEmployee(created.getId(), dto);

        assertEquals("Updated", result.getFirstName());
        assertEquals("Employee", result.getLastName());
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenEmployeeNotFound() {
        EmployeeUpdateRequestDto dto = createUpdateDto(null);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.updateEmployee(99999L, dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenNationalIdExists() {
        EmployeeResponseDto first = createEmployee();
        EmployeeResponseDto second = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(second);
        dto.setNationalId(first.getNationalId());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.updateEmployee(second.getId(), dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenEmployeeNumberExists() {
        EmployeeResponseDto first = createEmployee();
        EmployeeResponseDto second = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(second);
        dto.setEmployeeNumber(first.getEmployeeNumber());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.updateEmployee(second.getId(), dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenEmailExists() {
        EmployeeResponseDto first = createEmployee();
        EmployeeResponseDto second = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(second);
        dto.setEmail(first.getEmail());

        assertThrows(
                DuplicateResourceException.class,
                () -> employeeService.updateEmployee(second.getId(), dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenDepartmentDoesNotExist() {
        EmployeeResponseDto created = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(created);
        dto.setDepartmentId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.updateEmployee(created.getId(), dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenUserDoesNotExist() {
        EmployeeResponseDto created = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(created);
        dto.setUserId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.updateEmployee(created.getId(), dto)
        );
    }

    @Test
    void updateEmployee_shouldThrowExceptionWhenPositionDoesNotExist() {
        EmployeeResponseDto created = createEmployee();

        EmployeeUpdateRequestDto dto = createUpdateDto(created);
        dto.setPositionId(99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.updateEmployee(created.getId(), dto)
        );
    }

    // DELETE

    @Test
    void deleteEmployee_shouldDeleteEmployee() {
        EmployeeResponseDto created = createEmployee();

        employeeService.deleteEmployee(created.getId());

        assertFalse(employeeRepository.existsById(created.getId()));
    }

    @Test
    void deleteEmployee_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> employeeService.deleteEmployee(99999L)
        );
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenEmployeeExists() {
        EmployeeResponseDto created = createEmployee();

        assertTrue(employeeService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenEmployeeDoesNotExist() {
        assertFalse(employeeService.existsById(99999L));
    }

    // EXISTS BY NATIONAL ID

    @Test
    void existsByNationalId_shouldReturnTrueWhenNationalIdExists() {
        EmployeeResponseDto created = createEmployee();

        assertTrue(employeeService.existsByNationalId(created.getNationalId()));
    }

    @Test
    void existsByNationalId_shouldReturnFalseWhenNationalIdDoesNotExist() {
        assertFalse(employeeService.existsByNationalId("99999999999"));
    }

    // EXISTS BY EMPLOYEE NUMBER

    @Test
    void existsByEmployeeNumber_shouldReturnTrueWhenNumberExists() {
        EmployeeResponseDto created = createEmployee();

        assertTrue(
                employeeService.existsByEmployeeNumber(
                        created.getEmployeeNumber())
        );
    }

    @Test
    void existsByEmployeeNumber_shouldReturnFalseWhenNumberDoesNotExist() {
        assertFalse(employeeService.existsByEmployeeNumber("UNKNOWN"));
    }

    // EXISTS BY EMAIL

    @Test
    void existsByEmail_shouldReturnTrueWhenEmailExists() {
        EmployeeResponseDto created = createEmployee();

        assertTrue(employeeService.existsByEmail(created.getEmail()));
    }

    @Test
    void existsByEmail_shouldReturnFalseWhenEmailDoesNotExist() {
        assertFalse(employeeService.existsByEmail("unknown@test.com"));
    }

    // COUNT

    @Test
    void countEmployees_shouldReturnEmployeeCount() {
        createEmployee();
        createEmployee();

        assertEquals(2L, employeeService.countEmployees());
    }

    // HELPER METHODS

    private EmployeeResponseDto createEmployee() {
        return employeeService.createEmployee(createEmployeeDto());
    }

    private EmployeeCreateRequestDto createEmployeeDto() {
        String unique = UUID.randomUUID().toString();
        String digits = String.format(
                "%010d",
                Math.abs(UUID.randomUUID().getMostSignificantBits())
                        % 10_000_000_000L
        );

        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();

        dto.setFirstName("Ahmet");
        dto.setLastName("Yılmaz");
        dto.setNationalId("1" + digits);
        dto.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        dto.setEmail(unique.substring(0, 8) + "@test.com");
        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.of(2025, 1, 1));
        dto.setAddress("Test Address");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        return dto;
    }

    private EmployeeUpdateRequestDto createUpdateDto(
            EmployeeResponseDto employee) {

        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();

        if (employee == null) {
            dto.setFirstName("Ahmet");
            dto.setLastName("Yılmaz");
            dto.setNationalId("12345678901");
            dto.setEmployeeNumber("EMP-UNKNOWN");
            dto.setEmail("unknown@test.com");
        } else {
            dto.setFirstName(employee.getFirstName());
            dto.setLastName(employee.getLastName());
            dto.setNationalId(employee.getNationalId());
            dto.setEmployeeNumber(employee.getEmployeeNumber());
            dto.setEmail(employee.getEmail());
        }

        dto.setPhoneNumber("5551234567");
        dto.setHireDate(LocalDate.of(2025, 1, 1));
        dto.setAddress("Updated Address");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        return dto;
    }

    private Department createDepartment() {
        String unique = UUID.randomUUID().toString();

        Department department =
                new Department("Department-" + unique.substring(0, 8),
                        "Test department", null);

        return departmentRepository.save(department);
    }

    private User createUser() {
        String unique = UUID.randomUUID().toString();

        User user = new User(
                "user-" + unique.substring(0, 8),
                unique.substring(0, 8) + "@user.com",
                "password"
        );

        return userRepository.save(user);
    }

    private Position createPosition() {
        String unique = UUID.randomUUID().toString();

        Position position = new Position(
                "Position-" + unique.substring(0, 8),
                "Test position"
        );

        return positionRepository.save(position);
    }
}
