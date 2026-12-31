
package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.impl.PositionRepositoryImp;
import org.example.peopleflow.repository.PositionRepository;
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
@Import(PositionRepositoryImp.class)
class PositionRepositoryTest {

    @Autowired
    private PositionRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private Position createPosition() {
        String unique = UUID.randomUUID().toString();

        return new Position(
                "Position-" + unique,
                "Test position description"
        );
    }

    private Employee createEmployee(Position position) {
        String unique = UUID.randomUUID().toString();

        Employee employee = new Employee();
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
        employee.setPosition(position);

        return employee;
    }

    @Test
    void save_shouldSavePosition() {
        Position position = createPosition();

        Position saved = repository.save(position);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals(position.getTitle(), saved.getTitle());
    }

    @Test
    void findAll_shouldReturnAllPositions() {
        repository.save(createPosition());
        repository.save(createPosition());

        assertTrue(repository.findAll().size() >= 2);
    }

    @Test
    void findById_shouldReturnPositionWhenExists() {
        Position saved = repository.save(createPosition());

        var result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getTitle(), result.get().getTitle());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    @Test
    void findByTitle_shouldReturnPositionIgnoringCase() {
        Position position = createPosition();
        repository.save(position);

        var result = repository.findByTitle(position.getTitle().toUpperCase());

        assertTrue(result.isPresent());
        assertEquals(position.getTitle(), result.get().getTitle());
    }

    @Test
    void findByTitle_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findByTitle("NonExistingPosition").isEmpty());
    }

    @Test
    void findByTitleContaining_shouldReturnMatchingPositions() {
        String keyword = UUID.randomUUID().toString().substring(0, 8);

        repository.save(new Position("Developer-" + keyword, "Description"));
        repository.save(new Position("Manager-" + keyword, "Description"));

        var result = repository.findByTitleContaining(keyword);

        assertEquals(2, result.size());
    }

    @Test
    void findByTitleContaining_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByTitleContaining("NoMatchingTitle").isEmpty());
    }

    @Test
    void findByActive_shouldReturnActivePositions() {
        Position activePosition = createPosition();
        activePosition.setActive(true);

        Position inactivePosition = createPosition();
        inactivePosition.setActive(false);

        repository.save(activePosition);
        repository.save(inactivePosition);

        var result = repository.findByActive(true);

        assertTrue(result.stream().anyMatch(
                position -> position.getId().equals(activePosition.getId())
        ));
        assertFalse(result.stream().anyMatch(
                position -> position.getId().equals(inactivePosition.getId())
        ));
    }

    @Test
    void findByActive_shouldReturnInactivePositions() {
        Position position = createPosition();
        position.setActive(false);
        repository.save(position);

        var result = repository.findByActive(false);

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(position.getId())
        ));
    }

    @Test
    void findAllActive_shouldReturnOnlyActivePositions() {
        Position activePosition = createPosition();
        activePosition.setActive(true);

        Position inactivePosition = createPosition();
        inactivePosition.setActive(false);

        repository.save(activePosition);
        repository.save(inactivePosition);

        var result = repository.findAllActive();

        assertTrue(result.stream().anyMatch(
                position -> position.getId().equals(activePosition.getId())
        ));
        assertFalse(result.stream().anyMatch(
                position -> position.getId().equals(inactivePosition.getId())
        ));
    }

    @Test
    void update_shouldUpdatePosition() {
        Position position = repository.save(createPosition());
        String updatedTitle = "Updated-" + UUID.randomUUID();

        position.setTitle(updatedTitle);
        position.setDescription("Updated description");
        position.setActive(false);

        Position updated = repository.update(position);

        assertEquals(updatedTitle, updated.getTitle());
        assertEquals("Updated description", updated.getDescription());
        assertFalse(updated.isActive());
    }

    @Test
    void deleteById_shouldDeletePosition() {
        Position position = repository.save(createPosition());

        repository.deleteById(position.getId());

        assertFalse(repository.existsById(position.getId()));
    }

    @Test
    void deleteById_shouldNotThrowWhenPositionDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeletePosition() {
        Position position = repository.save(createPosition());

        repository.delete(position);

        assertFalse(repository.existsById(position.getId()));
    }

    @Test
    void deleteAll_shouldDeleteAllPositions() {
        repository.save(createPosition());
        repository.save(createPosition());

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Position position = repository.save(createPosition());

        assertTrue(repository.existsById(position.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void existsByTitle_shouldReturnTrueIgnoringCase() {
        Position position = createPosition();
        repository.save(position);

        assertTrue(repository.existsByTitle(position.getTitle().toUpperCase()));
    }

    @Test
    void existsByTitle_shouldReturnFalseWhenNotExists() {
        assertFalse(repository.existsByTitle("NonExistingPosition"));
    }

    @Test
    void count_shouldReturnPositionCount() {
        repository.save(createPosition());
        repository.save(createPosition());

        assertTrue(repository.count() >= 2);
    }

    @Test
    void countByActive_shouldReturnActivePositionCount() {
        Position position = createPosition();
        position.setActive(true);
        repository.save(position);

        assertTrue(repository.countByActive(true) >= 1);
    }

    @Test
    void countByActive_shouldReturnInactivePositionCount() {
        Position position = createPosition();
        position.setActive(false);
        repository.save(position);

        assertTrue(repository.countByActive(false) >= 1);
    }

    @Test
    void countEmployeesByPositionId_shouldReturnEmployeeCount() {
        Position position = repository.save(createPosition());

        Employee employee1 = createEmployee(position);
        Employee employee2 = createEmployee(position);

        entityManager.persist(employee1);
        entityManager.persist(employee2);

        assertEquals(2, repository.countEmployeesByPositionId(position.getId()));
    }

    @Test
    void countEmployeesByPositionId_shouldReturnZeroWhenNoEmployees() {
        Position position = repository.save(createPosition());

        assertEquals(0, repository.countEmployeesByPositionId(position.getId()));
    }
}
