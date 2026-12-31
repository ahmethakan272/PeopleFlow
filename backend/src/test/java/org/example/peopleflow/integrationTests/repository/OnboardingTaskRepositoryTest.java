
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.OnboardingTask;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import org.example.peopleflow.repository.OnboardingTaskRepository;
import org.example.peopleflow.repository.impl.OnboardingTaskRepositoryImp;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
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
@Import(OnboardingTaskRepositoryImp.class)
class OnboardingTaskRepositoryTest {

    @Autowired
    private OnboardingTaskRepository repository;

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

    // Görevi atıyan opsiyonel assignedBy
    private OnboardingTask createTask(Employee employee) {
        OnboardingTask task = new OnboardingTask();
        task.setTitle("Test Onboarding Task");
        task.setDescription("Test Description");
        task.setType(OnboardingTaskType.ONBOARDING);
        task.setStatus(OnboardingTaskStatus.PENDING);
        task.setDueDate(LocalDate.of(2025, 6, 15));
        task.setEmployee(employee);

        return task;
    }

    @Test
    void save_shouldSaveTask() {
        Employee employee = createEmployee();
        OnboardingTask task = createTask(employee);

        OnboardingTask saved = repository.save(task);

        assertNotNull(saved.getId());
        assertEquals("Test Onboarding Task", saved.getTitle());
        assertNotNull(saved.getCreatedAt());
    }

    @Test
    void findAll_shouldReturnAllTasks() {
        Employee employee = createEmployee();

        repository.save(createTask(employee));
        repository.save(createTask(employee));

        assertEquals(2, repository.findAll().size());
    }

    @Test
    void findById_shouldReturnTaskWhenExists() {
        Employee employee = createEmployee();
        OnboardingTask saved = repository.save(createTask(employee));

        assertTrue(repository.findById(saved.getId()).isPresent());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    @Test
    void findByEmployeeId_shouldReturnEmployeeTasks() {
        Employee employee = createEmployee();
        Employee otherEmployee = createEmployee();

        repository.save(createTask(employee));
        repository.save(createTask(otherEmployee));

        assertEquals(1, repository.findByEmployeeId(employee.getId()).size());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoTasksExist() {
        Employee employee = createEmployee();

        assertTrue(repository.findByEmployeeId(employee.getId()).isEmpty());
    }

    @Test
    void findByAssignedById_shouldReturnAssignedTasks() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setAssignedBy(assignedBy);
        repository.save(task);

        assertEquals(1, repository.findByAssignedById(assignedBy.getId()).size());
    }

    @Test
    void findByAssignedById_shouldReturnEmptyWhenNoTasksExist() {
        Employee employee = createEmployee();

        assertTrue(repository.findByAssignedById(employee.getId()).isEmpty());
    }

    @Test
    void findByStatus_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setStatus(OnboardingTaskStatus.IN_PROGRESS);
        repository.save(task);

        assertEquals(1, repository.findByStatus("IN_PROGRESS").size());
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoTasksMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(repository.findByStatus("COMPLETED").isEmpty());
    }

    @Test
    void findByType_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setType(OnboardingTaskType.OFFBOARDING);
        repository.save(task);

        assertEquals(1, repository.findByType("OFFBOARDING").size());
    }

    @Test
    void findByType_shouldReturnEmptyWhenNoTasksMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(repository.findByType("OFFBOARDING").isEmpty());
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setStatus(OnboardingTaskStatus.IN_PROGRESS);
        repository.save(task);

        assertEquals(
                1,
                repository.findByEmployeeIdAndStatus(
                        employee.getId(),
                        "IN_PROGRESS"
                ).size()
        );
    }

    @Test
    void findByEmployeeIdAndStatus_shouldReturnEmptyWhenNoTasksMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(
                repository.findByEmployeeIdAndStatus(
                        employee.getId(),
                        "COMPLETED"
                ).isEmpty()
        );
    }

    @Test
    void findByDueDate_shouldReturnTasksWithMatchingDate() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertEquals(
                1,
                repository.findByDueDate(LocalDate.of(2025, 6, 15)).size()
        );
    }

    @Test
    void findByDueDate_shouldReturnEmptyWhenDateDoesNotMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(
                repository.findByDueDate(LocalDate.of(2025, 7, 15)).isEmpty()
        );
    }

    @Test
    void findByDueDateBetween_shouldReturnTasksWithinRange() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertEquals(
                1,
                repository.findByDueDateBetween(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                ).size()
        );
    }

    @Test
    void findByDueDateBetween_shouldReturnEmptyWhenNoTasksInRange() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(
                repository.findByDueDateBetween(
                        LocalDate.of(2025, 7, 1),
                        LocalDate.of(2025, 7, 30)
                ).isEmpty()
        );
    }

    @Test
    void findOverdueTasks_shouldReturnOverdueIncompleteTasks() {
        Employee employee = createEmployee();

        OnboardingTask overdueTask = createTask(employee);
        overdueTask.setDueDate(LocalDate.of(2025, 6, 1));
        overdueTask.setStatus(OnboardingTaskStatus.PENDING);
        repository.save(overdueTask);

        assertEquals(
                1,
                repository.findOverdueTasks(LocalDate.of(2025, 6, 15)).size()
        );
    }

    @Test
    void findOverdueTasks_shouldNotReturnCompletedTasks() {
        Employee employee = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setDueDate(LocalDate.of(2025, 6, 1));
        task.setStatus(OnboardingTaskStatus.COMPLETED);
        repository.save(task);

        assertTrue(
                repository.findOverdueTasks(LocalDate.of(2025, 6, 15)).isEmpty()
        );
    }

    @Test
    void findByEmployeeIdAndType_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        OnboardingTask task = createTask(employee);
        task.setType(OnboardingTaskType.OFFBOARDING);
        repository.save(task);

        assertEquals(
                1,
                repository.findByEmployeeIdAndType(
                        employee.getId(),
                        "OFFBOARDING"
                ).size()
        );
    }

    @Test
    void findByEmployeeIdAndType_shouldReturnEmptyWhenNoTasksMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertTrue(
                repository.findByEmployeeIdAndType(
                        employee.getId(),
                        "OFFBOARDING"
                ).isEmpty()
        );
    }

    @Test
    void update_shouldUpdateTask() {
        Employee employee = createEmployee();
        OnboardingTask task = repository.save(createTask(employee));

        task.setTitle("Updated Task");
        task.setStatus(OnboardingTaskStatus.COMPLETED);

        OnboardingTask updated = repository.update(task);

        assertEquals("Updated Task", updated.getTitle());
        assertEquals(OnboardingTaskStatus.COMPLETED, updated.getStatus());
    }

    @Test
    void deleteById_shouldDeleteTask() {
        Employee employee = createEmployee();
        OnboardingTask task = repository.save(createTask(employee));

        repository.deleteById(task.getId());

        assertFalse(repository.existsById(task.getId()));
    }

    @Test
    void deleteById_shouldDoNothingWhenTaskDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeleteTask() {
        Employee employee = createEmployee();
        OnboardingTask task = repository.save(createTask(employee));

        repository.delete(task);

        assertEquals(0, repository.count());
    }

    @Test
    void deleteAll_shouldDeleteAllTasks() {
        Employee employee = createEmployee();

        repository.save(createTask(employee));
        repository.save(createTask(employee));

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenTaskExists() {
        Employee employee = createEmployee();
        OnboardingTask task = repository.save(createTask(employee));

        assertTrue(repository.existsById(task.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenTaskDoesNotExist() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void count_shouldReturnTaskCount() {
        Employee employee = createEmployee();

        repository.save(createTask(employee));
        repository.save(createTask(employee));

        assertEquals(2, repository.count());
    }

    @Test
    void countByEmployeeId_shouldReturnEmployeeTaskCount() {
        Employee employee = createEmployee();
        Employee otherEmployee = createEmployee();

        repository.save(createTask(employee));
        repository.save(createTask(employee));
        repository.save(createTask(otherEmployee));

        assertEquals(2, repository.countByEmployeeId(employee.getId()));
    }

    @Test
    void countByEmployeeIdAndStatus_shouldReturnMatchingTaskCount() {
        Employee employee = createEmployee();

        OnboardingTask pendingTask = createTask(employee);
        repository.save(pendingTask);

        OnboardingTask completedTask = createTask(employee);
        completedTask.setStatus(OnboardingTaskStatus.COMPLETED);
        repository.save(completedTask);

        assertEquals(
                1,
                repository.countByEmployeeIdAndStatus(
                        employee.getId(),
                        "PENDING"
                )
        );
    }

    @Test
    void countByEmployeeIdAndStatus_shouldReturnZeroWhenNoTasksMatch() {
        Employee employee = createEmployee();
        repository.save(createTask(employee));

        assertEquals(
                0,
                repository.countByEmployeeIdAndStatus(
                        employee.getId(),
                        "COMPLETED"
                )
        );
    }
}
