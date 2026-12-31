
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.dto.response.OnboardingTaskResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.OnboardingTaskRepositoryImp;
import org.example.peopleflow.service.OnboardingTaskService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        OnboardingTaskService.class,
        OnboardingTaskRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class OnboardingTaskServiceIntegrationTest {

    @Autowired
    private OnboardingTaskService onboardingTaskService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // EMPLOYEE HELPER

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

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

        return employeeRepository.save(employee);
    }

    // DTO HELPERS

    private OnboardingTaskCreateRequestDto createCreateDto(Long employeeId) {
        return new OnboardingTaskCreateRequestDto(
                "Test Task",
                "Test task description",
                OnboardingTaskType.ONBOARDING,
                OnboardingTaskStatus.PENDING,
                LocalDate.of(2025, 6, 15),
                null,
                employeeId,
                null
        );
    }

    private OnboardingTaskUpdateRequestDto createUpdateDto(Long employeeId) {
        return new OnboardingTaskUpdateRequestDto(
                "Updated Task",
                "Updated task description",
                OnboardingTaskType.OFFBOARDING,
                OnboardingTaskStatus.IN_PROGRESS,
                LocalDate.of(2025, 7, 15),
                null,
                employeeId,
                null
        );
    }

    // TASK HELPER

    private OnboardingTaskResponseDto createTask(Employee employee) {
        return onboardingTaskService.createTask(
                createCreateDto(employee.getId())
        );
    }

    // CREATE

    @Test
    void createTask_shouldCreateTask() {
        Employee employee = createEmployee();

        OnboardingTaskResponseDto response =
                onboardingTaskService.createTask(
                        createCreateDto(employee.getId())
                );

        assertNotNull(response.getId());
        assertEquals("Test Task", response.getTitle());
        assertEquals("Test task description", response.getDescription());
        assertEquals(OnboardingTaskType.ONBOARDING, response.getType());
        assertEquals(OnboardingTaskStatus.PENDING, response.getStatus());
        assertEquals(employee.getId(), response.getEmployeeId());
        assertEquals("Ahmet Yılmaz", response.getEmployeeName());
    }

    @Test
    void createTask_shouldCreateTaskWithAssignedBy() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();

        OnboardingTaskCreateRequestDto dto =
                new OnboardingTaskCreateRequestDto(
                        "Assigned Task",
                        "Task assigned by another employee",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.PENDING,
                        LocalDate.of(2025, 6, 15),
                        null,
                        employee.getId(),
                        assignedBy.getId()
                );

        OnboardingTaskResponseDto response =
                onboardingTaskService.createTask(dto);

        assertEquals(employee.getId(), response.getEmployeeId());
        assertEquals(assignedBy.getId(), response.getAssignedById());
        assertEquals("Ahmet Yılmaz", response.getAssignedByName());
    }

    @Test
    void createTask_shouldThrowWhenEmployeeDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.createTask(
                        createCreateDto(99999L)
                )
        );
    }

    @Test
    void createTask_shouldThrowWhenAssignedByDoesNotExist() {
        Employee employee = createEmployee();

        OnboardingTaskCreateRequestDto dto =
                new OnboardingTaskCreateRequestDto(
                        "Test Task",
                        "Test description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.PENDING,
                        LocalDate.of(2025, 6, 15),
                        null,
                        employee.getId(),
                        99999L
                );

        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.createTask(dto)
        );
    }

    // GET ALL

    @Test
    void getAllTasks_shouldReturnAllTasks() {
        Employee employee = createEmployee();

        createTask(employee);
        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getAllTasks();

        assertEquals(2, result.size());
    }

    @Test
    void getAllTasks_shouldReturnEmptyListWhenNoTasksExist() {
        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getAllTasks();

        assertTrue(result.isEmpty());
    }

    // GET BY ID

    @Test
    void getTaskById_shouldReturnTask() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        OnboardingTaskResponseDto response =
                onboardingTaskService.getTaskById(created.getId());

        assertEquals(created.getId(), response.getId());
        assertEquals("Test Task", response.getTitle());
    }

    @Test
    void getTaskById_shouldThrowWhenTaskDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.getTaskById(99999L)
        );
    }

    // GET BY EMPLOYEE ID

    @Test
    void getTasksByEmployeeId_shouldReturnEmployeeTasks() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        createTask(employee);
        createTask(employee);
        createTask(anotherEmployee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeId(employee.getId());

        assertEquals(2, result.size());
        assertTrue(
                result.stream().allMatch(
                        task -> task.getEmployeeId().equals(employee.getId())
                )
        );
    }

    @Test
    void getTasksByEmployeeId_shouldReturnEmptyListWhenNoTasksExist() {
        Employee employee = createEmployee();

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeId(employee.getId());

        assertTrue(result.isEmpty());
    }

    // GET BY ASSIGNED BY ID

    @Test
    void getTasksByAssignedById_shouldReturnAssignedTasks() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();

        OnboardingTaskCreateRequestDto dto =
                new OnboardingTaskCreateRequestDto(
                        "Assigned Task",
                        "Test description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.PENDING,
                        LocalDate.of(2025, 6, 15),
                        null,
                        employee.getId(),
                        assignedBy.getId()
                );

        onboardingTaskService.createTask(dto);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByAssignedById(assignedBy.getId());

        assertEquals(1, result.size());
        assertEquals(assignedBy.getId(), result.get(0).getAssignedById());
    }

    @Test
    void getTasksByAssignedById_shouldReturnEmptyListWhenNoTasksExist() {
        Employee employee = createEmployee();

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByAssignedById(employee.getId());

        assertTrue(result.isEmpty());
    }

    // GET BY STATUS

    @Test
    void getTasksByStatus_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByStatus(
                        OnboardingTaskStatus.PENDING.name()
                );

        assertEquals(1, result.size());
        assertEquals(OnboardingTaskStatus.PENDING, result.get(0).getStatus());
    }

    @Test
    void getTasksByStatus_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByStatus(
                        OnboardingTaskStatus.COMPLETED.name()
                );

        assertTrue(result.isEmpty());
    }

    // GET BY TYPE

    @Test
    void getTasksByType_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByType(
                        OnboardingTaskType.ONBOARDING.name()
                );

        assertEquals(1, result.size());
        assertEquals(OnboardingTaskType.ONBOARDING, result.get(0).getType());
    }

    @Test
    void getTasksByType_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByType(
                        OnboardingTaskType.OFFBOARDING.name()
                );

        assertTrue(result.isEmpty());
    }

    // GET BY EMPLOYEE ID AND STATUS

    @Test
    void getTasksByEmployeeIdAndStatus_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeIdAndStatus(
                        employee.getId(),
                        OnboardingTaskStatus.PENDING.name()
                );

        assertEquals(1, result.size());
        assertEquals(OnboardingTaskStatus.PENDING, result.get(0).getStatus());
    }

    @Test
    void getTasksByEmployeeIdAndStatus_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeIdAndStatus(
                        employee.getId(),
                        OnboardingTaskStatus.COMPLETED.name()
                );

        assertTrue(result.isEmpty());
    }

    // GET BY DUE DATE

    @Test
    void getTasksByDueDate_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByDueDate(
                        LocalDate.of(2025, 6, 15)
                );

        assertEquals(1, result.size());
        assertEquals(
                LocalDate.of(2025, 6, 15),
                result.get(0).getDueDate()
        );
    }

    @Test
    void getTasksByDueDate_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByDueDate(
                        LocalDate.of(2025, 8, 15)
                );

        assertTrue(result.isEmpty());
    }

    // GET BY DUE DATE BETWEEN

    @Test
    void getTasksByDueDateBetween_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByDueDateBetween(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                );

        assertEquals(1, result.size());
    }

    @Test
    void getTasksByDueDateBetween_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByDueDateBetween(
                        LocalDate.of(2025, 7, 1),
                        LocalDate.of(2025, 7, 30)
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void getTasksByDueDateBetween_shouldThrowWhenStartDateIsNull() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.getTasksByDueDateBetween(
                        null,
                        LocalDate.of(2025, 6, 30)
                )
        );
    }

    @Test
    void getTasksByDueDateBetween_shouldThrowWhenEndDateIsNull() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.getTasksByDueDateBetween(
                        LocalDate.of(2025, 6, 1),
                        null
                )
        );
    }

    @Test
    void getTasksByDueDateBetween_shouldThrowWhenEndDateIsBeforeStartDate() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.getTasksByDueDateBetween(
                        LocalDate.of(2025, 6, 30),
                        LocalDate.of(2025, 6, 1)
                )
        );
    }

    // GET OVERDUE TASKS

    @Test
    void getOverdueTasks_shouldReturnOverdueTasks() {
        Employee employee = createEmployee();

        OnboardingTaskCreateRequestDto dto =
                new OnboardingTaskCreateRequestDto(
                        "Overdue Task",
                        "Overdue task description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.PENDING,
                        LocalDate.of(2025, 6, 10),
                        null,
                        employee.getId(),
                        null
                );

        onboardingTaskService.createTask(dto);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getOverdueTasks(
                        LocalDate.of(2025, 6, 15)
                );

        assertEquals(1, result.size());
        assertEquals("Overdue Task", result.get(0).getTitle());
    }

    @Test
    void getOverdueTasks_shouldNotReturnCompletedTasks() {
        Employee employee = createEmployee();

        OnboardingTaskCreateRequestDto dto =
                new OnboardingTaskCreateRequestDto(
                        "Completed Task",
                        "Completed task description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.COMPLETED,
                        LocalDate.of(2025, 6, 10),
                        LocalDate.of(2025, 6, 10),
                        employee.getId(),
                        null
                );

        onboardingTaskService.createTask(dto);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getOverdueTasks(
                        LocalDate.of(2025, 6, 15)
                );

        assertTrue(result.isEmpty());
    }

    // GET BY EMPLOYEE ID AND TYPE

    @Test
    void getTasksByEmployeeIdAndType_shouldReturnMatchingTasks() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeIdAndType(
                        employee.getId(),
                        OnboardingTaskType.ONBOARDING.name()
                );

        assertEquals(1, result.size());
        assertEquals(OnboardingTaskType.ONBOARDING, result.get(0).getType());
    }

    @Test
    void getTasksByEmployeeIdAndType_shouldReturnEmptyListWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        List<OnboardingTaskResponseDto> result =
                onboardingTaskService.getTasksByEmployeeIdAndType(
                        employee.getId(),
                        OnboardingTaskType.OFFBOARDING.name()
                );

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void updateTask_shouldUpdateTask() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        OnboardingTaskResponseDto response =
                onboardingTaskService.updateTask(
                        created.getId(),
                        createUpdateDto(employee.getId())
                );

        assertEquals("Updated Task", response.getTitle());
        assertEquals("Updated task description", response.getDescription());
        assertEquals(OnboardingTaskType.OFFBOARDING, response.getType());
        assertEquals(OnboardingTaskStatus.IN_PROGRESS, response.getStatus());
        assertEquals(
                LocalDate.of(2025, 7, 15),
                response.getDueDate()
        );
    }

    @Test
    void updateTask_shouldUpdateAssignedBy() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        OnboardingTaskUpdateRequestDto dto =
                new OnboardingTaskUpdateRequestDto(
                        "Updated Task",
                        "Updated description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.IN_PROGRESS,
                        LocalDate.of(2025, 7, 15),
                        null,
                        employee.getId(),
                        assignedBy.getId()
                );

        OnboardingTaskResponseDto response =
                onboardingTaskService.updateTask(created.getId(), dto);

        assertEquals(assignedBy.getId(), response.getAssignedById());
    }

    @Test
    void updateTask_shouldThrowWhenTaskDoesNotExist() {
        Employee employee = createEmployee();

        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.updateTask(
                        99999L,
                        createUpdateDto(employee.getId())
                )
        );
    }

    @Test
    void updateTask_shouldThrowWhenEmployeeDoesNotExist() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.updateTask(
                        created.getId(),
                        createUpdateDto(99999L)
                )
        );
    }

    @Test
    void updateTask_shouldThrowWhenAssignedByDoesNotExist() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        OnboardingTaskUpdateRequestDto dto =
                new OnboardingTaskUpdateRequestDto(
                        "Updated Task",
                        "Updated description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.IN_PROGRESS,
                        LocalDate.of(2025, 7, 15),
                        null,
                        employee.getId(),
                        99999L
                );

        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.updateTask(created.getId(), dto)
        );
    }

    @Test
    void updateTask_shouldRemoveAssignedByWhenNullIsProvided() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();

        OnboardingTaskCreateRequestDto createDto =
                new OnboardingTaskCreateRequestDto(
                        "Test Task",
                        "Test description",
                        OnboardingTaskType.ONBOARDING,
                        OnboardingTaskStatus.PENDING,
                        LocalDate.of(2025, 6, 15),
                        null,
                        employee.getId(),
                        assignedBy.getId()
                );

        OnboardingTaskResponseDto created =
                onboardingTaskService.createTask(createDto);

        OnboardingTaskResponseDto response =
                onboardingTaskService.updateTask(
                        created.getId(),
                        createUpdateDto(employee.getId())
                );

        assertNull(response.getAssignedById());
        assertNull(response.getAssignedByName());
    }

    // DELETE

    @Test
    void deleteTask_shouldDeleteExistingTask() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        onboardingTaskService.deleteTask(created.getId());

        assertFalse(onboardingTaskService.existsById(created.getId()));
    }

    @Test
    void deleteTask_shouldThrowWhenTaskDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> onboardingTaskService.deleteTask(99999L)
        );
    }

    @Test
    void deleteAllTasks_shouldDeleteAllTasks() {
        Employee employee = createEmployee();

        createTask(employee);
        createTask(employee);

        onboardingTaskService.deleteAllTasks();

        assertEquals(0, onboardingTaskService.countTasks());
    }

    // EXISTS

    @Test
    void existsById_shouldReturnTrueWhenTaskExists() {
        Employee employee = createEmployee();
        OnboardingTaskResponseDto created = createTask(employee);

        assertTrue(onboardingTaskService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenTaskDoesNotExist() {
        assertFalse(onboardingTaskService.existsById(99999L));
    }

    // COUNT

    @Test
    void countTasks_shouldReturnTotalCount() {
        Employee employee = createEmployee();

        createTask(employee);
        createTask(employee);

        assertEquals(2, onboardingTaskService.countTasks());
    }

    @Test
    void countTasksByEmployeeId_shouldReturnEmployeeTaskCount() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();

        createTask(employee);
        createTask(employee);
        createTask(anotherEmployee);

        assertEquals(
                2,
                onboardingTaskService.countTasksByEmployeeId(employee.getId())
        );
    }

    @Test
    void countTasksByEmployeeIdAndStatus_shouldReturnMatchingCount() {
        Employee employee = createEmployee();

        createTask(employee);

        assertEquals(
                1,
                onboardingTaskService.countTasksByEmployeeIdAndStatus(
                        employee.getId(),
                        OnboardingTaskStatus.PENDING.name()
                )
        );
    }

    @Test
    void countTasksByEmployeeIdAndStatus_shouldReturnZeroWhenNoMatchExists() {
        Employee employee = createEmployee();

        createTask(employee);

        assertEquals(
                0,
                onboardingTaskService.countTasksByEmployeeIdAndStatus(
                        employee.getId(),
                        OnboardingTaskStatus.COMPLETED.name()
                )
        );
    }
}
