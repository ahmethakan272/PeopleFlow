
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.PerformanceEvaluationCreateRequestDto;
import org.example.peopleflow.dto.request.PerformanceEvaluationUpdateRequestDto;
import org.example.peopleflow.dto.response.PerformanceEvaluationResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.PerformanceEvaluationRepositoryImp;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.PerformanceEvaluationService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(
        replace = AutoConfigureTestDatabase.Replace.ANY
)
@Import({
        PerformanceEvaluationService.class,
        PerformanceEvaluationRepositoryImp.class,
        EmployeeRepositoryImp.class,
        UserRepositoryImp.class
})
class PerformanceEvaluationServiceIntegrationTest {

    @Autowired
    private PerformanceEvaluationService evaluationService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private UserRepository userRepository;

    // HELPERS

    private Employee createEmployee() {
        Employee employee = new Employee();

        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber(
                "EMP-" + unique.substring(0, 8)
        );
        employee.setEmail(
                unique.substring(0, 8) + "@test.com"
        );
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }

    private User createUser() {
        String unique = UUID.randomUUID().toString();

        User user = new User(
                "user-" + unique.substring(0, 8),
                unique.substring(0, 8) + "@test.com",
                "password"
        );

        return userRepository.save(user);
    }

    private PerformanceEvaluationCreateRequestDto createCreateDto(
            Long employeeId,
            Long evaluatorId) {

        PerformanceEvaluationCreateRequestDto dto =
                new PerformanceEvaluationCreateRequestDto();

        dto.setEvaluationPeriod(EvaluationPeriod.QUARTERLY);
        dto.setEvaluationDate(LocalDate.of(2025, 6, 15));

        dto.setProductivityScore(8);
        dto.setWorkQualityScore(8);
        dto.setTeamworkScore(8);
        dto.setCommunicationScore(8);
        dto.setResponsibilityScore(8);
        dto.setProblemSolvingScore(8);
        dto.setDisciplineScore(8);

        dto.setComment("Good performance");
        dto.setStrengths("Teamwork and communication");
        dto.setAreasForImprovement("Time management");

        dto.setPeriodStartDate(LocalDate.of(2025, 4, 1));
        dto.setPeriodEndDate(LocalDate.of(2025, 6, 30));

        dto.setEmployeeId(employeeId);
        dto.setEvaluatorId(evaluatorId);

        return dto;
    }

    private PerformanceEvaluationUpdateRequestDto createUpdateDto() {
        PerformanceEvaluationUpdateRequestDto dto =
                new PerformanceEvaluationUpdateRequestDto();

        dto.setEvaluationPeriod(EvaluationPeriod.ANNUALLY);
        dto.setEvaluationDate(LocalDate.of(2025, 12, 15));

        dto.setProductivityScore(9);
        dto.setWorkQualityScore(9);
        dto.setTeamworkScore(9);
        dto.setCommunicationScore(9);
        dto.setResponsibilityScore(9);
        dto.setProblemSolvingScore(9);
        dto.setDisciplineScore(9);

        dto.setComment("Updated performance");
        dto.setStrengths("Leadership");
        dto.setAreasForImprovement("Delegation");

        dto.setPeriodStartDate(LocalDate.of(2025, 1, 1));
        dto.setPeriodEndDate(LocalDate.of(2025, 12, 31));

        return dto;
    }

    private PerformanceEvaluationResponseDto createEvaluation(
            Employee employee,
            Employee evaluator) {

        return evaluationService.createEvaluation(
                createCreateDto(employee.getId(), evaluator.getId())
        );
    }

    // CREATE

    @Test
    void createEvaluation_shouldCreateEvaluationAndCalculateAverage() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto result =
                createEvaluation(employee, evaluator);

        assertNotNull(result.getId());
        assertEquals(employee.getId(), result.getEmployeeId());
        assertEquals(evaluator.getId(), result.getEvaluatorId());
        assertEquals(
                new BigDecimal("8.00"),
                result.getAverageScore()
        );
    }

    @Test
    void createEvaluation_shouldThrowWhenEmployeeDoesNotExist() {
        Employee evaluator = createEmployee();

        PerformanceEvaluationCreateRequestDto dto =
                createCreateDto(999L, evaluator.getId());

        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluationService.createEvaluation(dto)
        );
    }

    @Test
    void createEvaluation_shouldThrowWhenEvaluatorDoesNotExist() {
        Employee employee = createEmployee();

        PerformanceEvaluationCreateRequestDto dto =
                createCreateDto(employee.getId(), 999L);

        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluationService.createEvaluation(dto)
        );
    }

    @Test
    void createEvaluation_shouldThrowWhenScoreIsNull() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationCreateRequestDto dto =
                createCreateDto(employee.getId(), evaluator.getId());

        dto.setProductivityScore(null);

        assertThrows(
                BusinessRuleException.class,
                () -> evaluationService.createEvaluation(dto)
        );
    }

    // GET ALL AND MY EVALUATIONS

    @Test
    void getAllEvaluations_shouldReturnAllEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        createEvaluation(employee, evaluator);
        createEvaluation(employee, evaluator);

        assertEquals(2, evaluationService.getAllEvaluations().size());
    }

    @Test
    void getMyEvaluations_shouldReturnUserEvaluations() {
        User user = createUser();

        Employee employee = createEmployee();
        employee.setUser(user);
        employeeRepository.update(employee);

        Employee evaluator = createEmployee();

        createEvaluation(employee, evaluator);

        assertEquals(
                1,
                evaluationService.getMyEvaluations(
                        user.getUsername()
                ).size()
        );
    }

    // FIND BY ID

    @Test
    void getEvaluationById_shouldReturnEvaluation() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto created =
                createEvaluation(employee, evaluator);

        PerformanceEvaluationResponseDto result =
                evaluationService.getEvaluationById(created.getId());

        assertEquals(created.getId(), result.getId());

        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluationService.getEvaluationById(999L)
        );
    }

    // FIND BY EMPLOYEE, EVALUATOR AND PERIOD

    @Test
    void evaluationQueries_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto created =
                createEvaluation(employee, evaluator);

        assertEquals(
                1,
                evaluationService.getByEmployeeId(
                        employee.getId()
                ).size()
        );

        assertEquals(
                1,
                evaluationService.getByEvaluatorId(
                        evaluator.getId()
                ).size()
        );

        assertEquals(
                1,
                evaluationService.getByEvaluationPeriod(
                        EvaluationPeriod.QUARTERLY
                ).size()
        );

        assertEquals(
                1,
                evaluationService.getByEmployeeIdAndPeriod(
                        employee.getId(),
                        EvaluationPeriod.QUARTERLY
                ).size()
        );
    }

    // DATE QUERIES

    @Test
    void getByEvaluationDateBetween_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        createEvaluation(employee, evaluator);

        assertEquals(
                1,
                evaluationService.getByEvaluationDateBetween(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                ).size()
        );
    }

    @Test
    void getByEvaluationDateBetween_shouldThrowWhenDateRangeIsInvalid() {
        assertThrows(
                BusinessRuleException.class,
                () -> evaluationService.getByEvaluationDateBetween(
                        LocalDate.of(2025, 7, 1),
                        LocalDate.of(2025, 6, 1)
                )
        );
    }

    @Test
    void periodAndScoreQueries_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        createEvaluation(employee, evaluator);

        assertEquals(
                1,
                evaluationService.getByPeriodDates(
                        LocalDate.of(2025, 5, 1),
                        LocalDate.of(2025, 5, 31)
                ).size()
        );

        assertEquals(
                1,
                evaluationService.getByMinimumAverageScore(
                        new BigDecimal("7.00")
                ).size()
        );
    }

    // FIND BY ID AND EMPLOYEE ID

    @Test
    void getByIdAndEmployeeId_shouldCheckEmployeeOwnership() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto created =
                createEvaluation(employee, evaluator);

        PerformanceEvaluationResponseDto result =
                evaluationService.getByIdAndEmployeeId(
                        created.getId(),
                        employee.getId()
                );

        assertEquals(created.getId(), result.getId());

        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluationService.getByIdAndEmployeeId(
                        created.getId(),
                        anotherEmployee.getId()
                )
        );
    }

    // UPDATE

    @Test
    void updateEvaluation_shouldUpdateEvaluationAndRecalculateAverage() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto created =
                createEvaluation(employee, evaluator);

        PerformanceEvaluationResponseDto result =
                evaluationService.updateEvaluation(
                        created.getId(),
                        createUpdateDto()
                );

        assertEquals(
                EvaluationPeriod.ANNUALLY,
                result.getEvaluationPeriod()
        );
        assertEquals(
                new BigDecimal("9.00"),
                result.getAverageScore()
        );
    }

    @Test
    void updateEvaluation_shouldThrowWhenEvaluationDoesNotExist() {
        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluationService.updateEvaluation(
                        999L,
                        createUpdateDto()
                )
        );
    }

    // DELETE

    @Test
    void deleteOperations_shouldDeleteEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto first =
                createEvaluation(employee, evaluator);

        PerformanceEvaluationResponseDto second =
                createEvaluation(employee, evaluator);

        evaluationService.deleteEvaluationById(first.getId());

        assertFalse(
                evaluationService.existsById(first.getId())
        );

        evaluationService.deleteEvaluation(second.getId());

        assertFalse(
                evaluationService.existsById(second.getId())
        );

        createEvaluation(employee, evaluator);

        evaluationService.deleteAllEvaluations();

        assertEquals(0L, evaluationService.countEvaluations());
    }

    // EXISTS AND COUNT

    @Test
    void existsAndCount_shouldReturnCorrectResults() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluationResponseDto created =
                createEvaluation(employee, evaluator);

        assertTrue(
                evaluationService.existsById(created.getId())
        );

        assertTrue(
                evaluationService.existsByEmployeeId(employee.getId())
        );

        assertFalse(
                evaluationService.existsById(999L)
        );

        assertEquals(
                1L,
                evaluationService.countEvaluations()
        );

        assertEquals(
                1L,
                evaluationService.countByEmployeeId(employee.getId())
        );
    }
}
