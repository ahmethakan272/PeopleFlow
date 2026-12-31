
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.dto.response.TrainingResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.TrainingStatus;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.TrainingRepositoryImp;
import org.example.peopleflow.service.TrainingService;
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
        TrainingService.class,
        TrainingRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class TrainingServiceIntegrationTest {

    @Autowired
    private TrainingService trainingService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // CREATE

    @Test
    void createTraining_shouldCreateTraining() {
        TrainingResponseDto result = createTraining();

        assertNotNull(result.getId());
        assertEquals("Java Training", result.getTitle());
        assertEquals(TrainingStatus.PLANNED, result.getStatus());
        assertNotNull(result.getEmployeeId());
    }

    @Test
    void createTraining_shouldThrowException_whenEmployeeDoesNotExist() {
        TrainingCreateRequestDto dto = createCreateDto(
                "Java Training",
                999999L
        );

        assertThrows(IllegalArgumentException.class,
                () -> trainingService.createTraining(dto));
    }

    // GET ALL

    @Test
    void getAllTrainings_shouldReturnAllTrainings() {
        createTraining();
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.getAllTrainings();

        assertEquals(2, result.size());
    }

    // GET BY ID

    @Test
    void getTrainingById_shouldReturnTraining() {
        TrainingResponseDto created = createTraining();

        TrainingResponseDto result =
                trainingService.getTrainingById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals(created.getTitle(), result.getTitle());
    }

    @Test
    void getTrainingById_shouldThrowException_whenTrainingDoesNotExist() {
        assertThrows(IllegalArgumentException.class,
                () -> trainingService.getTrainingById(999999L));
    }

    // SEARCH BY TITLE

    @Test
    void searchByTitle_shouldReturnMatchingTrainings() {
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.searchByTitle("Java Training");

        assertEquals(1, result.size());
    }

    // GET BY EMPLOYEE ID

    @Test
    void getTrainingsByEmployeeId_shouldReturnEmployeeTrainings() {
        Employee employee = createEmployee();
        createTraining(employee);

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByEmployeeId(employee.getId());

        assertEquals(1, result.size());
        assertEquals(employee.getId(), result.get(0).getEmployeeId());
    }

    // GET BY STATUS

    @Test
    void getTrainingsByStatus_shouldReturnMatchingTrainings() {
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByStatus(
                        TrainingStatus.PLANNED.name()
                );

        assertEquals(1, result.size());
    }

    // GET BY PROVIDER

    @Test
    void getTrainingsByProvider_shouldReturnMatchingTrainings() {
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByProvider("Test Provider");

        assertEquals(1, result.size());
    }

    // GET BY INSTRUCTOR

    @Test
    void getTrainingsByInstructor_shouldReturnMatchingTrainings() {
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByInstructor("Test Instructor");

        assertEquals(1, result.size());
    }

    // GET BY START DATE

    @Test
    void getTrainingsByStartDate_shouldReturnMatchingTrainings() {
        LocalDate startDate = LocalDate.of(2025, 6, 1);
        Employee employee = createEmployee();

        createTraining(employee, startDate);

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByStartDate(startDate);

        assertEquals(1, result.size());
    }

    // GET BY START DATE BETWEEN

    @Test
    void getTrainingsByStartDateBetween_shouldReturnMatchingTrainings() {
        createTraining();

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByStartDateBetween(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                );

        assertEquals(1, result.size());
    }

    @Test
    void getTrainingsByStartDateBetween_shouldThrowException_whenStartDateIsNull() {
        assertThrows(IllegalArgumentException.class,
                () -> trainingService.getTrainingsByStartDateBetween(
                        null,
                        LocalDate.of(2025, 6, 30)
                ));
    }

    @Test
    void getTrainingsByStartDateBetween_shouldThrowException_whenEndDateIsNull() {
        assertThrows(IllegalArgumentException.class,
                () -> trainingService.getTrainingsByStartDateBetween(
                        LocalDate.of(2025, 6, 1),
                        null
                ));
    }

    @Test
    void getTrainingsByStartDateBetween_shouldThrowException_whenStartDateIsAfterEndDate() {
        assertThrows(IllegalArgumentException.class,
                () -> trainingService.getTrainingsByStartDateBetween(
                        LocalDate.of(2025, 6, 30),
                        LocalDate.of(2025, 6, 1)
                ));
    }

    // GET BY EMPLOYEE ID AND STATUS

    @Test
    void getTrainingsByEmployeeIdAndStatus_shouldReturnMatchingTrainings() {
        Employee employee = createEmployee();
        createTraining(employee);

        List<TrainingResponseDto> result =
                trainingService.getTrainingsByEmployeeIdAndStatus(
                        employee.getId(),
                        TrainingStatus.PLANNED.name()
                );

        assertEquals(1, result.size());
    }

    // UPDATE

    @Test
    void updateTraining_shouldUpdateTraining() {
        TrainingResponseDto created = createTraining();
        Employee employee = createEmployee();

        TrainingUpdateRequestDto dto = createUpdateDto(employee.getId());

        TrainingResponseDto result =
                trainingService.updateTraining(created.getId(), dto);

        assertEquals("Updated Java Training", result.getTitle());
        assertEquals(TrainingStatus.IN_PROGRESS, result.getStatus());
        assertEquals(employee.getId(), result.getEmployeeId());
    }

    @Test
    void updateTraining_shouldThrowException_whenTrainingDoesNotExist() {
        Employee employee = createEmployee();
        TrainingUpdateRequestDto dto = createUpdateDto(employee.getId());

        assertThrows(IllegalArgumentException.class,
                () -> trainingService.updateTraining(999999L, dto));
    }

    @Test
    void updateTraining_shouldThrowException_whenEmployeeDoesNotExist() {
        TrainingResponseDto created = createTraining();

        TrainingUpdateRequestDto dto = createUpdateDto(999999L);

        assertThrows(IllegalArgumentException.class,
                () -> trainingService.updateTraining(created.getId(), dto));
    }

    // DELETE BY ID

    @Test
    void deleteTraining_shouldDeleteTraining() {
        TrainingResponseDto created = createTraining();

        trainingService.deleteTraining(created.getId());

        assertFalse(trainingService.existsById(created.getId()));
    }

    @Test
    void deleteTraining_shouldThrowException_whenTrainingDoesNotExist() {
        assertThrows(IllegalArgumentException.class,
                () -> trainingService.deleteTraining(999999L));
    }

    // DELETE ALL

    @Test
    void deleteAllTrainings_shouldDeleteAllTrainings() {
        createTraining();
        createTraining();

        trainingService.deleteAllTrainings();

        assertEquals(0, trainingService.countTrainings());
    }

    // EXISTS

    @Test
    void existsById_shouldReturnTrue_whenTrainingExists() {
        TrainingResponseDto created = createTraining();

        assertTrue(trainingService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalse_whenTrainingDoesNotExist() {
        assertFalse(trainingService.existsById(999999L));
    }

    // COUNT

    @Test
    void countTrainings_shouldReturnTotalCount() {
        createTraining();
        createTraining();

        assertEquals(2, trainingService.countTrainings());
    }

    @Test
    void countTrainingsByEmployeeId_shouldReturnEmployeeTrainingCount() {
        Employee employee = createEmployee();

        createTraining(employee);
        createTraining(employee);

        assertEquals(
                2,
                trainingService.countTrainingsByEmployeeId(employee.getId())
        );
    }

    @Test
    void countTrainingsByStatus_shouldReturnMatchingCount() {
        createTraining();

        assertEquals(
                1,
                trainingService.countTrainingsByStatus(
                        TrainingStatus.PLANNED.name()
                )
        );
    }

    // HELPER METHODS

    private TrainingResponseDto createTraining() {
        return createTraining(createEmployee());
    }

    private TrainingResponseDto createTraining(Employee employee) {
        return createTraining(
                employee,
                LocalDate.of(2025, 6, 1)
        );
    }

    private TrainingResponseDto createTraining(
            Employee employee,
            LocalDate startDate
    ) {
        TrainingCreateRequestDto dto = createCreateDto(
                "Java Training",
                employee.getId()
        );

        dto.setStartDate(startDate);

        return trainingService.createTraining(dto);
    }

    private TrainingCreateRequestDto createCreateDto(
            String title,
            Long employeeId
    ) {
        return new TrainingCreateRequestDto(
                title,
                "Test training description",
                "Test Instructor",
                "Test Provider",
                LocalDate.of(2025, 6, 1),
                LocalDate.of(2025, 6, 5),
                20,
                TrainingStatus.PLANNED,
                employeeId,
                "Java Certificate"
        );
    }

    private TrainingUpdateRequestDto createUpdateDto(Long employeeId) {
        return new TrainingUpdateRequestDto(
                "Updated Java Training",
                "Updated description",
                "Updated Instructor",
                "Updated Provider",
                LocalDate.of(2025, 7, 1),
                LocalDate.of(2025, 7, 5),
                30,
                TrainingStatus.IN_PROGRESS,
                employeeId,
                "Updated Certificate"
        );
    }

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
}
