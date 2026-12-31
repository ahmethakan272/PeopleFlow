
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.PerformanceEvaluation;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.EvaluationPeriod;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.PerformanceEvaluationRepository;
import org.example.peopleflow.repository.impl.PerformanceEvaluationRepositoryImp;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(PerformanceEvaluationRepositoryImp.class)
class PerformanceEvaluationRepositoryTest {

    @Autowired
    private PerformanceEvaluationRepository repository;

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

    private PerformanceEvaluation createEvaluation(
            Employee employee,
            Employee evaluator,
            EvaluationPeriod period,
            LocalDate evaluationDate,
            LocalDate periodStartDate,
            LocalDate periodEndDate,
            BigDecimal averageScore
    ) {
        PerformanceEvaluation evaluation = new PerformanceEvaluation();

        evaluation.setEvaluationPeriod(period);
        evaluation.setEvaluationDate(evaluationDate);

        evaluation.setProductivityScore(8);
        evaluation.setWorkQualityScore(9);
        evaluation.setTeamworkScore(8);
        evaluation.setCommunicationScore(9);
        evaluation.setResponsibilityScore(8);
        evaluation.setProblemSolvingScore(9);
        evaluation.setDisciplineScore(8);

        evaluation.setAverageScore(averageScore);
        evaluation.setComment("Test evaluation");
        evaluation.setStrengths("Good teamwork");
        evaluation.setAreasForImprovement("Time management");

        evaluation.setPeriodStartDate(periodStartDate);
        evaluation.setPeriodEndDate(periodEndDate);

        evaluation.setEmployee(employee);
        evaluation.setEvaluator(evaluator);

        return evaluation;
    }

    // SAVE

    @Test
    void save_shouldSaveEvaluation() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation evaluation = createEvaluation(
                employee,
                evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        );

        PerformanceEvaluation saved = repository.save(evaluation);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals(new BigDecimal("8.50"), saved.getAverageScore());
    }

    // FIND ALL

    @Test
    void findAll_shouldReturnAllEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(2, repository.findAll().size());
    }

    @Test
    void findAll_shouldReturnEmptyListWhenNoEvaluationsExist() {
        assertTrue(repository.findAll().isEmpty());
    }

    // FIND BY ID

    @Test
    void findById_shouldReturnEvaluationWhenExists() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        Optional<PerformanceEvaluation> result =
                repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    // FIND BY EMPLOYEE ID

    @Test
    void findByEmployeeId_shouldReturnEmployeeEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(2, repository.findByEmployeeId(employee.getId()).size());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoEvaluationsExist() {
        Employee employee = createEmployee();

        assertTrue(repository.findByEmployeeId(employee.getId()).isEmpty());
    }

    // FIND BY EVALUATOR ID

    @Test
    void findByEvaluatorId_shouldReturnEvaluationsMadeByEvaluator() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertEquals(1, repository.findByEvaluatorId(evaluator.getId()).size());
    }

    @Test
    void findByEvaluatorId_shouldReturnEmptyWhenNoEvaluationsExist() {
        Employee evaluator = createEmployee();

        assertTrue(repository.findByEvaluatorId(evaluator.getId()).isEmpty());
    }

    // FIND BY EVALUATION PERIOD

    @Test
    void findByEvaluationPeriod_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.ANNUALLY,
                LocalDate.of(2025, 12, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 12, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(
                1,
                repository.findByEvaluationPeriod(EvaluationPeriod.MONTHLY).size()
        );
    }

    @Test
    void findByEvaluationPeriod_shouldReturnEmptyWhenNoMatchingEvaluationsExist() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertTrue(
                repository.findByEvaluationPeriod(EvaluationPeriod.SEMI_ANNUALLY)
                        .isEmpty()
        );
    }

    // FIND BY EMPLOYEE ID AND PERIOD

    @Test
    void findByEmployeeIdAndPeriod_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.ANNUALLY,
                LocalDate.of(2025, 12, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 12, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(
                1,
                repository.findByEmployeeIdAndPeriod(
                        employee.getId(),
                        EvaluationPeriod.MONTHLY
                ).size()
        );
    }

    @Test
    void findByEmployeeIdAndPeriod_shouldReturnEmptyWhenNoMatchingEvaluationExists() {
        Employee employee = createEmployee();

        assertTrue(
                repository.findByEmployeeIdAndPeriod(
                        employee.getId(),
                        EvaluationPeriod.MONTHLY
                ).isEmpty()
        );
    }

    // FIND BY EVALUATION DATE BETWEEN

    @Test
    void findByEvaluationDateBetween_shouldReturnEvaluationsInDateRange() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 2, 15),
                LocalDate.of(2025, 2, 1),
                LocalDate.of(2025, 2, 28),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 5, 15),
                LocalDate.of(2025, 5, 1),
                LocalDate.of(2025, 5, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(
                1,
                repository.findByEvaluationDateBetween(
                        LocalDate.of(2025, 2, 1),
                        LocalDate.of(2025, 3, 1)
                ).size()
        );
    }

    @Test
    void findByEvaluationDateBetween_shouldReturnEmptyWhenNoEvaluationInRange() {
        assertTrue(
                repository.findByEvaluationDateBetween(
                        LocalDate.of(2030, 1, 1),
                        LocalDate.of(2030, 12, 31)
                ).isEmpty()
        );
    }

    // FIND BY PERIOD DATES

    @Test
    void findByPeriodDates_shouldReturnOverlappingPeriods() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("8.50")
        ));

        List<PerformanceEvaluation> result =
                repository.findByPeriodDates(
                        LocalDate.of(2025, 3, 1),
                        LocalDate.of(2025, 4, 30)
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByPeriodDates_shouldReturnEmptyWhenNoPeriodsOverlap() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertTrue(
                repository.findByPeriodDates(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                ).isEmpty()
        );
    }

    // FIND BY EMPLOYEE ID AND EVALUATION DATE BETWEEN

    @Test
    void findByEmployeeIdAndEvaluationDateBetween_shouldReturnMatchingEvaluations() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 2, 15),
                LocalDate.of(2025, 2, 1),
                LocalDate.of(2025, 2, 28),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 5, 15),
                LocalDate.of(2025, 5, 1),
                LocalDate.of(2025, 5, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(
                1,
                repository.findByEmployeeIdAndEvaluationDateBetween(
                        employee.getId(),
                        LocalDate.of(2025, 2, 1),
                        LocalDate.of(2025, 3, 1)
                ).size()
        );
    }

    @Test
    void findByEmployeeIdAndEvaluationDateBetween_shouldReturnEmptyWhenNoMatchExists() {
        Employee employee = createEmployee();

        assertTrue(
                repository.findByEmployeeIdAndEvaluationDateBetween(
                        employee.getId(),
                        LocalDate.of(2025, 1, 1),
                        LocalDate.of(2025, 12, 31)
                ).isEmpty()
        );
    }

    // FIND BY MINIMUM AVERAGE SCORE

    @Test
    void findByMinimumAverageScore_shouldReturnEvaluationsAboveMinimum() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("6.50")
        ));

        assertEquals(
                1,
                repository.findByMinimumAverageScore(
                        new BigDecimal("8.00")
                ).size()
        );
    }

    @Test
    void findByMinimumAverageScore_shouldReturnEmptyWhenNoScoreMatches() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("6.50")
        ));

        assertTrue(
                repository.findByMinimumAverageScore(
                        new BigDecimal("9.00")
                ).isEmpty()
        );
    }

    // FIND BY ID AND EMPLOYEE ID

    @Test
    void findByIdAndEmployeeId_shouldReturnEvaluationWhenBothMatch() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        Optional<PerformanceEvaluation> result =
                repository.findByIdAndEmployeeId(
                        saved.getId(),
                        employee.getId()
                );

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findByIdAndEmployeeId_shouldReturnEmptyWhenEmployeeDoesNotMatch() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();
        Employee anotherEmployee = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertTrue(
                repository.findByIdAndEmployeeId(
                        saved.getId(),
                        anotherEmployee.getId()
                ).isEmpty()
        );
    }

    // UPDATE

    @Test
    void update_shouldUpdateEvaluation() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        saved.setAverageScore(new BigDecimal("9.50"));
        saved.setComment("Updated evaluation");

        PerformanceEvaluation updated = repository.update(saved);

        assertEquals(new BigDecimal("9.50"), updated.getAverageScore());
        assertEquals("Updated evaluation", updated.getComment());
    }

    // DELETE BY ID

    @Test
    void deleteById_shouldDeleteEvaluation() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.deleteById(saved.getId());

        assertFalse(repository.existsById(saved.getId()));
    }

    // DELETE

    @Test
    void delete_shouldDeleteEvaluation() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.delete(saved);

        assertFalse(repository.existsById(saved.getId()));
    }

    // DELETE ALL

    @Test
    void deleteAll_shouldDeleteAllEvaluations() {
        Employee firstEmployee = createEmployee();
        Employee secondEmployee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                firstEmployee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                secondEmployee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("9.00")
        ));

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenEvaluationExists() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        PerformanceEvaluation saved = repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertTrue(repository.existsById(saved.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenEvaluationDoesNotExist() {
        assertFalse(repository.existsById(-1L));
    }

    // EXISTS BY EMPLOYEE ID

    @Test
    void existsByEmployeeId_shouldReturnTrueWhenEvaluationExists() {
        Employee employee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        assertTrue(repository.existsByEmployeeId(employee.getId()));
    }

    @Test
    void existsByEmployeeId_shouldReturnFalseWhenEvaluationDoesNotExist() {
        Employee employee = createEmployee();

        assertFalse(repository.existsByEmployeeId(employee.getId()));
    }

    // COUNT

    @Test
    void count_shouldReturnTotalEvaluationCount() {
        Employee firstEmployee = createEmployee();
        Employee secondEmployee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                firstEmployee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                secondEmployee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("9.00")
        ));

        assertEquals(2, repository.count());
    }

    // COUNT BY EMPLOYEE ID

    @Test
    void countByEmployeeId_shouldReturnEmployeeEvaluationCount() {
        Employee employee = createEmployee();
        Employee anotherEmployee = createEmployee();
        Employee evaluator = createEmployee();

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.MONTHLY,
                LocalDate.of(2025, 1, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 31),
                new BigDecimal("8.50")
        ));

        repository.save(createEvaluation(
                employee, evaluator,
                EvaluationPeriod.QUARTERLY,
                LocalDate.of(2025, 4, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 3, 31),
                new BigDecimal("9.00")
        ));

        repository.save(createEvaluation(
                anotherEmployee, evaluator,
                EvaluationPeriod.ANNUALLY,
                LocalDate.of(2025, 12, 15),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 12, 31),
                new BigDecimal("7.50")
        ));

        assertEquals(2, repository.countByEmployeeId(employee.getId()));
        assertEquals(0, repository.countByEmployeeId(-1L));
    }
}
