
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.*;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest // Spring test ortamı hazırlar veritbanaı işlemeleri için en son rollback yapar
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY) // Herhangi bir test veritabanı kullan
@Import(EmployeeRepositoryImp.class) // Test Ortamına Dahil Eder
class EmployeeRepositoryTest {

    @Autowired // İhtiyac duyulan nesneyi verir burda DI gibi çalışır
    private EmployeeRepository employeeRepository;

    @PersistenceContext // JPA oldugu için  entity manager olustur içine entity  manager yerleşitr nesnesi
    private EntityManager entityManager;

    private Employee createEmployee(String firstName, String lastName) {
        Employee employee = new Employee();

        String unique = UUID.randomUUID().toString();

        employee.setFirstName(firstName);
        employee.setLastName(lastName);
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employee;
    }

    @Test
    void shouldSaveEmployee() {
        Employee employee = createEmployee("Ahmet", "Yılmaz");

        Employee saved = employeeRepository.save(employee);

        assertNotNull(saved.getId());
        assertEquals("Ahmet", saved.getFirstName());
    }

    @Test
    void shouldFindAllEmployees() {
        employeeRepository.save(createEmployee("Ahmet", "Yılmaz"));
        employeeRepository.save(createEmployee("Mehmet", "Demir"));

        List<Employee> employees = employeeRepository.findAll();

        assertEquals(2, employees.size());
    }

    @Test
    void shouldFindEmployeeById() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        var result = employeeRepository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldReturnEmptyWhenEmployeeIdDoesNotExist() {
        assertTrue(employeeRepository.findById(-1L).isEmpty());
    }

    @Test
    void shouldFindEmployeeByNationalId() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        var result = employeeRepository.findByNationalId(saved.getNationalId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldFindEmployeeByEmployeeNumber() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        var result = employeeRepository.findByEmployeeNumber(
                saved.getEmployeeNumber()
        );

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldFindEmployeeByEmail() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        var result = employeeRepository.findByEmail(saved.getEmail());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void shouldFindEmployeesByFirstNameContaining() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        List<Employee> result =
                employeeRepository.findByFirstNameContaining("hme");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByLastNameContaining() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        List<Employee> result =
                employeeRepository.findByLastNameContaining("ılmaz");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByFullNameContaining() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        List<Employee> result =
                employeeRepository.findByFullNameContaining("Ahmet Yılmaz");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByStatus() {
        Employee saved = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        List<Employee> result = employeeRepository.findByStatus("ACTIVE");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByPositionContaining() {
        Position position = new Position();
        position.setTitle("Software Developer");
        position.setDescription("Test position");

        entityManager.persist(position);

        Employee employee = createEmployee("Ahmet", "Yılmaz");
        employee.setPosition(position);

        Employee saved = employeeRepository.save(employee);

        List<Employee> result =
                employeeRepository.findByPositionContaining("Developer");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByDepartmentId() {
        Department department = new Department();
        department.setName("Software");
        department.setDescription("Software department");

        entityManager.persist(department);

        Employee employee = createEmployee("Ahmet", "Yılmaz");
        employee.setDepartment(department);

        Employee saved = employeeRepository.save(employee);

        List<Employee> result =
                employeeRepository.findByDepartmentId(department.getId());

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeesByDepartmentName() {
        Department department = new Department();
        department.setName("Software");
        department.setDescription("Software department");

        entityManager.persist(department);

        Employee employee = createEmployee("Ahmet", "Yılmaz");
        employee.setDepartment(department);

        Employee saved = employeeRepository.save(employee);

        List<Employee> result =
                employeeRepository.findByDepartmentName("software");

        assertTrue(result.stream().anyMatch(
                e -> e.getId().equals(saved.getId())
        ));
    }

    @Test
    void shouldFindEmployeeByUserId() {
        User user = new User(
                "testuser_" + UUID.randomUUID().toString().substring(0, 8),
                UUID.randomUUID() + "@test.com",
                "password"
        );

        entityManager.persist(user);

        Employee employee = createEmployee("Ahmet", "Yılmaz");
        employee.setUser(user);

        employeeRepository.save(employee);

        var result = employeeRepository.findByUserId(user.getId());

        assertTrue(result.isPresent());
        assertEquals(user.getId(), result.get().getUser().getId());
    }

    @Test
    void shouldUpdateEmployee() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        employee.setFirstName("Mehmet");

        Employee updated = employeeRepository.update(employee);

        assertEquals("Mehmet", updated.getFirstName());
    }

    @Test
    void shouldDeleteEmployeeById() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        Long id = employee.getId();

        employeeRepository.deleteById(id);

        assertFalse(employeeRepository.existsById(id));
    }

    @Test
    void shouldDeleteEmployee() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        Long id = employee.getId();

        employeeRepository.delete(employee);

        assertFalse(employeeRepository.existsById(id));
    }

    @Test
    void shouldDeleteAllEmployees() {
        employeeRepository.save(createEmployee("Ahmet", "Yılmaz"));
        employeeRepository.save(createEmployee("Mehmet", "Demir"));

        employeeRepository.deleteAll();

        assertEquals(0, employeeRepository.count());
    }

    @Test
    void shouldCheckEmployeeExistsById() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        assertTrue(employeeRepository.existsById(employee.getId()));
    }

    @Test
    void shouldCheckEmployeeExistsByNationalId() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        assertTrue(employeeRepository.existsByNationalId(employee.getNationalId()));
    }

    @Test
    void shouldCheckEmployeeExistsByEmployeeNumber() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        assertTrue(employeeRepository.existsByEmployeeNumber(
                employee.getEmployeeNumber()
        ));
    }

    @Test
    void shouldCheckEmployeeExistsByEmail() {
        Employee employee = employeeRepository.save(
                createEmployee("Ahmet", "Yılmaz")
        );

        assertTrue(employeeRepository.existsByEmail(employee.getEmail()));
    }

    @Test
    void shouldReturnEmployeeCount() {
        employeeRepository.save(createEmployee("Ahmet", "Yılmaz"));
        employeeRepository.save(createEmployee("Mehmet", "Demir"));

        assertEquals(2, employeeRepository.count());
    }
}
