package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.DepartmentRepository;
import org.example.peopleflow.repository.impl.DepartmentRepositoryImp;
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
@Import(DepartmentRepositoryImp.class)
class DepartmentRepositoryTest {

    @Autowired
    private DepartmentRepository departmentRepository;

    @PersistenceContext
    private EntityManager entityManager;

    // Test için Employee oluşturur.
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

    // Test için Department oluşturur.
    private Department createDepartment() {
        String unique = UUID.randomUUID().toString();

        Department department = new Department(
                "Department-" + unique.substring(0, 8),
                "Test description",
                null
        );

        return department;
    }

    // SAVE

    @Test
    void save_shouldSaveDepartment() {
        Department department = createDepartment();

        Department saved = departmentRepository.save(department);

        assertNotNull(saved.getId());
        assertEquals(department.getName(), saved.getName());
        assertNotNull(saved.getCreatedAt());
    }

    // FIND ALL

    @Test
    void findAll_shouldReturnAllDepartments() {
        departmentRepository.save(createDepartment());
        departmentRepository.save(createDepartment());

        assertEquals(2, departmentRepository.findAll().size());
    }

    // FIND BY ID

    @Test
    void findById_shouldReturnDepartmentWhenExists() {
        Department department = departmentRepository.save(createDepartment());

        var result = departmentRepository.findById(department.getId());

        assertTrue(result.isPresent());
        assertEquals(department.getName(), result.get().getName());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        var result = departmentRepository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY NAME

    @Test
    void findByName_shouldReturnDepartmentWhenExists() {
        Department department = departmentRepository.save(createDepartment());

        var result = departmentRepository.findByName(department.getName());

        assertTrue(result.isPresent());
        assertEquals(department.getId(), result.get().getId());
    }

    @Test
    void findByName_shouldReturnEmptyWhenNotExists() {
        var result = departmentRepository.findByName("NonExistingDepartment");

        assertTrue(result.isEmpty());
    }

    // FIND BY NAME CONTAINING

    @Test
    void findByNameContaining_shouldReturnMatchingDepartments() {
        Department department = new Department(
                "Software Development",
                "Test description",
                null
        );

        departmentRepository.save(department);

        var result = departmentRepository.findByNameContaining("software");

        assertEquals(1, result.size());
        assertEquals(department.getName(), result.get(0).getName());
    }

    @Test
    void findByNameContaining_shouldReturnEmptyWhenNoMatch() {
        departmentRepository.save(createDepartment());

        var result = departmentRepository.findByNameContaining(
                "NonExistingName"
        );

        assertTrue(result.isEmpty());
    }

    // FIND BY MANAGER ID

    @Test
    void findByManagerId_shouldReturnDepartmentWhenExists() {
        Employee manager = createEmployee();

        Department department = new Department(
                "Management Department",
                "Test description",
                manager
        );

        departmentRepository.save(department);

        var result = departmentRepository.findByManagerId(manager.getId());

        assertTrue(result.isPresent());
        assertEquals(department.getId(), result.get().getId());
    }

    @Test
    void findByManagerId_shouldReturnEmptyWhenNotExists() {
        var result = departmentRepository.findByManagerId(-1L);

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void update_shouldUpdateDepartment() {
        Department department = departmentRepository.save(createDepartment());

        department.setName("Updated Department");

        Department updated = departmentRepository.update(department);


        assertEquals("Updated Department", updated.getName());

        Department found = entityManager.find(
                Department.class,
                department.getId()
        );

        assertEquals("Updated Department", found.getName());
        assertNotNull(found.getUpdatedAt());
    }

    // DELETE BY ID

    @Test
    void deleteById_shouldDeleteDepartmentWhenExists() {
        Department department = departmentRepository.save(createDepartment());

        departmentRepository.deleteById(department.getId());

        assertFalse(departmentRepository.existsById(department.getId()));
    }

    @Test
    void deleteById_shouldDoNothingWhenNotExists() {
        assertDoesNotThrow(() -> departmentRepository.deleteById(-1L));
    }

    // DELETE

    @Test
    void delete_shouldDeleteDepartment() {
        Department department = departmentRepository.save(createDepartment());

        departmentRepository.delete(department);

        assertFalse(departmentRepository.existsById(department.getId()));
    }

    // DELETE ALL

    @Test
    void deleteAll_shouldDeleteAllDepartments() {
        departmentRepository.save(createDepartment());
        departmentRepository.save(createDepartment());

        departmentRepository.deleteAll();

        assertEquals(0, departmentRepository.count());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Department department = departmentRepository.save(createDepartment());

        assertTrue(departmentRepository.existsById(department.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(departmentRepository.existsById(-1L));
    }

    // EXISTS BY NAME

    @Test
    void existsByName_shouldReturnTrueWhenExists() {
        Department department = departmentRepository.save(createDepartment());

        assertTrue(departmentRepository.existsByName(department.getName()));
    }

    @Test
    void existsByName_shouldReturnFalseWhenNotExists() {
        assertFalse(departmentRepository.existsByName("NonExistingDepartment"));
    }

    // COUNT

    @Test
    void count_shouldReturnDepartmentCount() {
        departmentRepository.save(createDepartment());
        departmentRepository.save(createDepartment());

        assertEquals(2, departmentRepository.count());
    }
}