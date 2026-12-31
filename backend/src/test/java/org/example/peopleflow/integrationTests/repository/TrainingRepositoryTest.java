
package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Training;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.TrainingStatus;
import org.example.peopleflow.repository.TrainingRepository;
import org.example.peopleflow.repository.impl.TrainingRepositoryImp;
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
@Import(TrainingRepositoryImp.class)
class TrainingRepositoryTest {

    @Autowired
    private TrainingRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private Training createTraining() {
        Training training = new Training();
        training.setTitle("Java Training");
        training.setDescription("Java training description");
        training.setInstructor("Ahmet Yılmaz");
        training.setProvider("Test Academy");
        training.setStartDate(LocalDate.of(2025, 6, 10));
        training.setEndDate(LocalDate.of(2025, 6, 15));
        training.setDurationHours(30);
        training.setStatus(TrainingStatus.PLANNED);
        training.setCertificate("Java Certificate");

        return training;
    }

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        Employee employee = new Employee();
        employee.setFirstName("Mehmet");
        employee.setLastName("Demir");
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

    @Test
    void save_shouldSaveTraining() {
        Training training = createTraining();

        Training saved = repository.save(training);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals("Java Training", saved.getTitle());
    }

    @Test
    void findAll_shouldReturnAllTrainings() {
        repository.save(createTraining());
        repository.save(createTraining());

        assertTrue(repository.findAll().size() >= 2);
    }

    @Test
    void findById_shouldReturnTrainingWhenExists() {
        Training saved = repository.save(createTraining());

        var result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getTitle(), result.get().getTitle());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    @Test
    void findByTitleContaining_shouldReturnMatchingTrainings() {
        String keyword = UUID.randomUUID().toString().substring(0, 8);

        Training training = createTraining();
        training.setTitle("Java-" + keyword);
        repository.save(training);

        var result = repository.findByTitleContaining(keyword);

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByTitleContaining_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByTitleContaining("NoMatchingTraining").isEmpty()
        );
    }

    @Test
    void findByEmployeeId_shouldReturnEmployeeTrainings() {
        Employee employee = createEmployee();

        Training training = createTraining();
        training.setEmployee(employee);
        repository.save(training);

        var result = repository.findByEmployeeId(employee.getId());

        assertEquals(1, result.size());
        assertEquals(training.getId(), result.get(0).getId());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByEmployeeId(-1L).isEmpty());
    }

    @Test
    void findByStatus_shouldReturnMatchingTrainings() {
        Training training = createTraining();
        training.setStatus(TrainingStatus.PLANNED);
        repository.save(training);

        var result = repository.findByStatus(
                TrainingStatus.PLANNED.name()
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoMatch() {
        Training training = createTraining();
        training.setStatus(TrainingStatus.PLANNED);
        repository.save(training);

        assertTrue(
                repository.findByStatus("COMPLETED").isEmpty()
        );
    }

    @Test
    void findByProvider_shouldReturnMatchingTrainingsIgnoringCase() {
        Training training = createTraining();
        training.setProvider("Test Academy");
        repository.save(training);

        var result = repository.findByProvider("test academy");

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByProvider_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByProvider("Unknown Provider").isEmpty());
    }

    @Test
    void findByInstructor_shouldReturnMatchingTrainingsIgnoringCase() {
        Training training = createTraining();
        training.setInstructor("Ahmet Yılmaz");
        repository.save(training);

        var result = repository.findByInstructor("ahmet yılmaz");

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByInstructor_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByInstructor("Unknown Instructor").isEmpty());
    }

    @Test
    void findByStartDate_shouldReturnMatchingTrainings() {
        Training training = createTraining();
        repository.save(training);

        var result = repository.findByStartDate(
                LocalDate.of(2025, 6, 10)
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByStartDate_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByStartDate(LocalDate.of(2020, 1, 1)).isEmpty()
        );
    }

    @Test
    void findByStartDateBetween_shouldReturnTrainingsInRange() {
        Training training = createTraining();
        repository.save(training);

        var result = repository.findByStartDateBetween(
                LocalDate.of(2025, 6, 1),
                LocalDate.of(2025, 6, 30)
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(training.getId())
        ));
    }

    @Test
    void findByStartDateBetween_shouldReturnEmptyWhenNoMatch() {
        var result = repository.findByStartDateBetween(
                LocalDate.of(2020, 1, 1),
                LocalDate.of(2020, 1, 31)
        );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnMatchingTrainings() {
        Employee employee = createEmployee();

        Training training = createTraining();
        training.setEmployee(employee);
        training.setStatus(TrainingStatus.PLANNED);
        repository.save(training);

        var result = repository.findByEmployeeIdAndStatus(
                employee.getId(),
                TrainingStatus.PLANNED.name()
        );

        assertEquals(1, result.size());
        assertEquals(training.getId(), result.get(0).getId());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnEmptyWhenStatusDoesNotMatch() {
        Employee employee = createEmployee();

        Training training = createTraining();
        training.setEmployee(employee);
        training.setStatus(TrainingStatus.PLANNED);
        repository.save(training);

        assertTrue(
                repository.findByEmployeeIdAndStatus(
                        employee.getId(),
                        "COMPLETED"
                ).isEmpty()
        );
    }

    @Test
    void update_shouldUpdateTraining() {
        Training training = repository.save(createTraining());

        training.setTitle("Updated Training");
        training.setDescription("Updated description");
        training.setDurationHours(40);

        Training updated = repository.update(training);

        assertEquals("Updated Training", updated.getTitle());
        assertEquals("Updated description", updated.getDescription());
        assertEquals(40, updated.getDurationHours());
    }

    @Test
    void deleteById_shouldDeleteTraining() {
        Training training = repository.save(createTraining());

        repository.deleteById(training.getId());

        assertFalse(repository.existsById(training.getId()));
    }

    @Test
    void deleteById_shouldNotThrowWhenTrainingDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeleteTraining() {
        Training training = repository.save(createTraining());

        repository.delete(training);

        assertFalse(repository.existsById(training.getId()));
    }

    @Test
    void deleteAll_shouldDeleteAllTrainings() {
        repository.save(createTraining());
        repository.save(createTraining());

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Training training = repository.save(createTraining());

        assertTrue(repository.existsById(training.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void count_shouldReturnTrainingCount() {
        repository.save(createTraining());
        repository.save(createTraining());

        assertTrue(repository.count() >= 2);
    }

    @Test
    void countByEmployeeId_shouldReturnEmployeeTrainingCount() {
        Employee employee = createEmployee();

        Training training1 = createTraining();
        training1.setEmployee(employee);

        Training training2 = createTraining();
        training2.setEmployee(employee);

        repository.save(training1);
        repository.save(training2);

        assertEquals(2, repository.countByEmployeeId(employee.getId()));
    }

    @Test
    void countByEmployeeId_shouldReturnZeroWhenEmployeeHasNoTrainings() {
        Employee employee = createEmployee();

        assertEquals(0, repository.countByEmployeeId(employee.getId()));
    }

    @Test
    void countByStatus_shouldReturnMatchingTrainingCount() {
        Training training = createTraining();
        training.setStatus(TrainingStatus.PLANNED);
        repository.save(training);

        assertTrue(
                repository.countByStatus(TrainingStatus.PLANNED.name()) >= 1
        );
    }

    @Test
    void countByStatus_shouldReturnZeroWhenNoMatchingStatus() {
        assertEquals(
                0,
                repository.countByStatus("COMPLETED")
        );
    }
}
