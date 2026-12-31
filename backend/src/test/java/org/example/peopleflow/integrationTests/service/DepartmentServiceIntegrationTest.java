
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.example.peopleflow.dto.response.DepartmentResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.exception.DuplicateResourceException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.repository.DepartmentRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.DepartmentRepositoryImp;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.service.DepartmentService;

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
        DepartmentService.class,
        DepartmentRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class DepartmentServiceIntegrationTest {

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    // CREATE

    @Test
    void createDepartment_shouldCreateDepartment() {
        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        "IT Department", "Technology department", null);

        DepartmentResponseDto result =
                departmentService.createDepartment(dto);

        assertNotNull(result.getId());
        assertEquals("IT Department", result.getName());
        assertEquals("Technology department", result.getDescription());
    }

    @Test
    void createDepartment_shouldCreateDepartmentWithManager() {
        Employee manager = createEmployee();

        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        "HR Department", "Human resources", manager.getId());

        DepartmentResponseDto result =
                departmentService.createDepartment(dto);

        assertEquals(manager.getId(), result.getManagerId());
        assertEquals(
                manager.getFirstName() + " " + manager.getLastName(),
                result.getManagerName()
        );
    }

    @Test
    void createDepartment_shouldThrowExceptionWhenNameExists() {
        createDepartment("IT Department", null);

        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        "IT Department", "Another department", null);

        assertThrows(
                DuplicateResourceException.class,
                () -> departmentService.createDepartment(dto)
        );
    }

    @Test
    void createDepartment_shouldThrowExceptionWhenManagerDoesNotExist() {
        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        "IT Department", "Technology", 99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> departmentService.createDepartment(dto)
        );
    }

    @Test
    void createDepartment_shouldThrowExceptionWhenManagerAlreadyAssigned() {
        Employee manager = createEmployee();

        createDepartment("IT Department", manager.getId());

        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        "HR Department", "Human resources", manager.getId());

        assertThrows(
                DuplicateResourceException.class,
                () -> departmentService.createDepartment(dto)
        );
    }

    // GET ALL

    @Test
    void getAllDepartments_shouldReturnDepartments() {
        createDepartment("IT Department", null);
        createDepartment("HR Department", null);

        assertEquals(2, departmentService.getAllDepartments().size());
    }

    // GET BY ID

    @Test
    void getDepartmentById_shouldReturnDepartment() {
        DepartmentResponseDto created =
                createDepartment("IT Department", null);

        DepartmentResponseDto result =
                departmentService.getDepartmentById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals("IT Department", result.getName());
    }

    @Test
    void getDepartmentById_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> departmentService.getDepartmentById(99999L)
        );
    }

    // GET BY NAME

    @Test
    void getDepartmentByName_shouldReturnDepartment() {
        createDepartment("IT Department", null);

        var result = departmentService.getDepartmentByName("IT Department");

        assertTrue(result.isPresent());
        assertEquals("IT Department", result.get().getName());
    }

    @Test
    void getDepartmentByName_shouldReturnEmptyWhenNotFound() {
        var result = departmentService.getDepartmentByName("Unknown");

        assertTrue(result.isEmpty());
    }

    // GET BY NAME CONTAINING

    @Test
    void getDepartmentsByNameContaining_shouldReturnMatchingDepartments() {
        createDepartment("IT Department", null);
        createDepartment("HR Department", null);

        var result = departmentService.getDepartmentsByNameContaining("IT");

        assertEquals(1, result.size());
        assertEquals("IT Department", result.get(0).getName());
    }

    // GET BY MANAGER ID

    @Test
    void getDepartmentByManagerId_shouldReturnDepartment() {
        Employee manager = createEmployee();
        createDepartment("IT Department", manager.getId());

        var result =
                departmentService.getDepartmentByManagerId(manager.getId());

        assertTrue(result.isPresent());
        assertEquals(manager.getId(), result.get().getManagerId());
    }

    @Test
    void getDepartmentByManagerId_shouldReturnEmptyWhenNotFound() {
        var result = departmentService.getDepartmentByManagerId(99999L);

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void updateDepartment_shouldUpdateDepartment() {
        DepartmentResponseDto created =
                createDepartment("IT Department", null);

        DepartmentUpdateRequestDto dto =
                new DepartmentUpdateRequestDto(
                        "Updated IT", "Updated description", null);

        DepartmentResponseDto result =
                departmentService.updateDepartment(created.getId(), dto);

        assertEquals("Updated IT", result.getName());
        assertEquals("Updated description", result.getDescription());
    }

    @Test
    void updateDepartment_shouldThrowExceptionWhenDepartmentNotFound() {
        DepartmentUpdateRequestDto dto =
                new DepartmentUpdateRequestDto(
                        "Updated IT", "Description", null);

        assertThrows(
                ResourceNotFoundException.class,
                () -> departmentService.updateDepartment(99999L, dto)
        );
    }

    @Test
    void updateDepartment_shouldThrowExceptionWhenNameAlreadyExists() {
        DepartmentResponseDto first =
                createDepartment("IT Department", null);

        DepartmentResponseDto second =
                createDepartment("HR Department", null);

        DepartmentUpdateRequestDto dto =
                new DepartmentUpdateRequestDto(
                        "IT Department", "Updated description", null);

        assertThrows(
                DuplicateResourceException.class,
                () -> departmentService.updateDepartment(second.getId(), dto)
        );
    }

    @Test
    void updateDepartment_shouldThrowExceptionWhenManagerDoesNotExist() {
        DepartmentResponseDto created =
                createDepartment("IT Department", null);

        DepartmentUpdateRequestDto dto =
                new DepartmentUpdateRequestDto(
                        "IT Department", "Description", 99999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> departmentService.updateDepartment(created.getId(), dto)
        );
    }

    @Test
    void updateDepartment_shouldThrowExceptionWhenManagerAssignedToAnotherDepartment() {
        Employee manager = createEmployee();

        createDepartment("IT Department", manager.getId());

        DepartmentResponseDto second =
                createDepartment("HR Department", null);

        DepartmentUpdateRequestDto dto =
                new DepartmentUpdateRequestDto(
                        "HR Department", "Description", manager.getId());

        assertThrows(
                DuplicateResourceException.class,
                () -> departmentService.updateDepartment(second.getId(), dto)
        );
    }

    // DELETE

    @Test
    void deleteDepartment_shouldDeleteDepartment() {
        DepartmentResponseDto created =
                createDepartment("IT Department", null);

        departmentService.deleteDepartment(created.getId());

        assertFalse(departmentRepository.existsById(created.getId()));
    }

    @Test
    void deleteDepartment_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> departmentService.deleteDepartment(99999L)
        );
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenDepartmentExists() {
        DepartmentResponseDto created =
                createDepartment("IT Department", null);

        assertTrue(departmentService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenDepartmentDoesNotExist() {
        assertFalse(departmentService.existsById(99999L));
    }

    // EXISTS BY NAME

    @Test
    void existsByName_shouldReturnTrueWhenNameExists() {
        createDepartment("IT Department", null);

        assertTrue(departmentService.existsByName("IT Department"));
    }

    @Test
    void existsByName_shouldReturnFalseWhenNameDoesNotExist() {
        assertFalse(departmentService.existsByName("Unknown"));
    }

    // COUNT

    @Test
    void countDepartments_shouldReturnDepartmentCount() {
        createDepartment("IT Department", null);
        createDepartment("HR Department", null);

        assertEquals(2L, departmentService.countDepartments());
    }

    // HELPER METHODS

    private DepartmentResponseDto createDepartment(
            String name, Long managerId) {

        DepartmentCreateRequestDto dto =
                new DepartmentCreateRequestDto(
                        name, "Test description", managerId);

        return departmentService.createDepartment(dto);
    }

    private Employee createEmployee() {
        Employee employee = new Employee();
        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }
}
