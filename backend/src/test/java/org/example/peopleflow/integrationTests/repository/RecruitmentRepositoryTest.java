
package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.Recruitment;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.RecruitmentStatus;
import org.example.peopleflow.repository.RecruitmentRepository;
import org.example.peopleflow.repository.impl.RecruitmentRepositoryImp;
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
@Import(RecruitmentRepositoryImp.class)
class RecruitmentRepositoryTest {

    @Autowired
    private RecruitmentRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private Recruitment createRecruitment() {
        String unique = UUID.randomUUID().toString();

        Recruitment recruitment = new Recruitment();
        recruitment.setCandidateFirstName("Ahmet");
        recruitment.setCandidateLastName("Yılmaz");
        recruitment.setEmail(unique.substring(0, 8) + "@test.com");
        recruitment.setPhoneNumber("5551234567");
        recruitment.setAppliedPosition("Developer");
        recruitment.setApplicationDate(LocalDate.of(2025, 6, 15));
        recruitment.setInterviewDate(LocalDate.of(2025, 6, 20));
        recruitment.setStatus(RecruitmentStatus.APPLIED);
        recruitment.setNotes("Test recruitment");

        return recruitment;
    }

    private Position createPosition() {
        String unique = UUID.randomUUID().toString();

        Position position = new Position(
                "Position-" + unique,
                "Test position"
        );

        entityManager.persist(position);
        return position;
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
    void save_shouldSaveRecruitment() {
        Recruitment recruitment = createRecruitment();

        Recruitment saved = repository.save(recruitment);

        assertNotNull(saved);
        assertNotNull(saved.getId());
        assertEquals(recruitment.getEmail(), saved.getEmail());
    }

    @Test
    void findAll_shouldReturnAllRecruitments() {
        repository.save(createRecruitment());
        repository.save(createRecruitment());

        assertTrue(repository.findAll().size() >= 2);
    }

    @Test
    void findById_shouldReturnRecruitmentWhenExists() {
        Recruitment saved = repository.save(createRecruitment());

        var result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getEmail(), result.get().getEmail());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findById(-1L).isEmpty());
    }

    @Test
    void findByEmail_shouldReturnMatchingRecruitmentIgnoringCase() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        var result = repository.findByEmail(
                recruitment.getEmail().toUpperCase()
        );

        assertEquals(1, result.size());
        assertEquals(recruitment.getEmail(), result.get(0).getEmail());
    }

    @Test
    void findByEmail_shouldReturnEmptyWhenNotExists() {
        assertTrue(repository.findByEmail("notfound@test.com").isEmpty());
    }

    @Test
    void findByCandidateFirstNameContaining_shouldReturnMatchingRecruitments() {
        Recruitment recruitment = createRecruitment();
        recruitment.setCandidateFirstName("Ahmet");
        repository.save(recruitment);

        var result = repository.findByCandidateFirstNameContaining("ahm");

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByCandidateFirstNameContaining_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByCandidateFirstNameContaining("NoMatchingName").isEmpty()
        );
    }

    @Test
    void findByCandidateLastNameContaining_shouldReturnMatchingRecruitments() {
        Recruitment recruitment = createRecruitment();
        recruitment.setCandidateLastName("Yılmaz");
        repository.save(recruitment);

        var result = repository.findByCandidateLastNameContaining("yıl");

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByCandidateLastNameContaining_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByCandidateLastNameContaining("NoMatchingSurname").isEmpty()
        );
    }

    @Test
    void findByStatus_shouldReturnMatchingRecruitments() {
        Recruitment recruitment = createRecruitment();
        recruitment.setStatus(RecruitmentStatus.APPLIED);
        repository.save(recruitment);

        var result = repository.findByStatus(
                RecruitmentStatus.APPLIED.name()
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByStatus_shouldReturnEmptyWhenNoMatch() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        assertTrue(
                repository.findByStatus("HIRED").isEmpty()
        );
    }

    @Test
    void findByPositionId_shouldReturnMatchingRecruitments() {
        Position position = createPosition();

        Recruitment recruitment = createRecruitment();
        recruitment.setPosition(position);
        repository.save(recruitment);

        var result = repository.findByPositionId(position.getId());

        assertEquals(1, result.size());
        assertEquals(recruitment.getId(), result.get(0).getId());
    }

    @Test
    void findByPositionId_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByPositionId(-1L).isEmpty());
    }

    @Test
    void findByReviewerId_shouldReturnMatchingRecruitments() {
        Employee reviewer = createEmployee();

        Recruitment recruitment = createRecruitment();
        recruitment.setReviewer(reviewer);
        repository.save(recruitment);

        var result = repository.findByReviewerId(reviewer.getId());

        assertEquals(1, result.size());
        assertEquals(recruitment.getId(), result.get(0).getId());
    }

    @Test
    void findByReviewerId_shouldReturnEmptyWhenNoMatch() {
        assertTrue(repository.findByReviewerId(-1L).isEmpty());
    }

    @Test
    void findByApplicationDate_shouldReturnMatchingRecruitments() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        var result = repository.findByApplicationDate(
                LocalDate.of(2025, 6, 15)
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByApplicationDate_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByApplicationDate(LocalDate.of(2020, 1, 1)).isEmpty()
        );
    }

    @Test
    void findByApplicationDateBetween_shouldReturnRecruitmentsInRange() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        var result = repository.findByApplicationDateBetween(
                LocalDate.of(2025, 6, 1),
                LocalDate.of(2025, 6, 30)
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByApplicationDateBetween_shouldReturnEmptyWhenNoMatch() {
        var result = repository.findByApplicationDateBetween(
                LocalDate.of(2020, 1, 1),
                LocalDate.of(2020, 1, 31)
        );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByInterviewDate_shouldReturnMatchingRecruitments() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        var result = repository.findByInterviewDate(
                LocalDate.of(2025, 6, 20)
        );

        assertTrue(result.stream().anyMatch(
                item -> item.getId().equals(recruitment.getId())
        ));
    }

    @Test
    void findByInterviewDate_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                repository.findByInterviewDate(LocalDate.of(2020, 1, 1)).isEmpty()
        );
    }

    @Test
    void findByStatusAndPositionId_shouldReturnMatchingRecruitments() {
        Position position = createPosition();

        Recruitment recruitment = createRecruitment();
        recruitment.setPosition(position);
        recruitment.setStatus(RecruitmentStatus.APPLIED);
        repository.save(recruitment);

        var result = repository.findByStatusAndPositionId(
                RecruitmentStatus.APPLIED.name(),
                position.getId()
        );

        assertEquals(1, result.size());
        assertEquals(recruitment.getId(), result.get(0).getId());
    }

    @Test
    void findByStatusAndPositionId_shouldReturnEmptyWhenPositionDoesNotMatch() {
        Position position = createPosition();

        Recruitment recruitment = createRecruitment();
        recruitment.setPosition(position);
        repository.save(recruitment);

        assertTrue(
                repository.findByStatusAndPositionId(
                        RecruitmentStatus.APPLIED.name(),
                        -1L
                ).isEmpty()
        );
    }

    @Test
    void update_shouldUpdateRecruitment() {
        Recruitment recruitment = repository.save(createRecruitment());

        recruitment.setCandidateFirstName("UpdatedName");
        recruitment.setNotes("Updated notes");

        Recruitment updated = repository.update(recruitment);

        assertEquals("UpdatedName", updated.getCandidateFirstName());
        assertEquals("Updated notes", updated.getNotes());
    }

    @Test
    void deleteById_shouldDeleteRecruitment() {
        Recruitment recruitment = repository.save(createRecruitment());

        repository.deleteById(recruitment.getId());

        assertFalse(repository.existsById(recruitment.getId()));
    }

    @Test
    void deleteById_shouldNotThrowWhenRecruitmentDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeleteRecruitment() {
        Recruitment recruitment = repository.save(createRecruitment());

        repository.delete(recruitment);

        assertFalse(repository.existsById(recruitment.getId()));
    }

    @Test
    void deleteAll_shouldDeleteAllRecruitments() {
        repository.save(createRecruitment());
        repository.save(createRecruitment());

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Recruitment recruitment = repository.save(createRecruitment());

        assertTrue(repository.existsById(recruitment.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void existsByEmail_shouldReturnTrueIgnoringCase() {
        Recruitment recruitment = createRecruitment();
        repository.save(recruitment);

        assertTrue(
                repository.existsByEmail(recruitment.getEmail().toUpperCase())
        );
    }

    @Test
    void existsByEmail_shouldReturnFalseWhenNotExists() {
        assertFalse(repository.existsByEmail("notfound@test.com"));
    }

    @Test
    void count_shouldReturnRecruitmentCount() {
        repository.save(createRecruitment());
        repository.save(createRecruitment());

        assertTrue(repository.count() >= 2);
    }

    @Test
    void countByStatus_shouldReturnMatchingRecruitmentCount() {
        Recruitment recruitment = createRecruitment();
        recruitment.setStatus(RecruitmentStatus.APPLIED);
        repository.save(recruitment);

        assertTrue(
                repository.countByStatus(RecruitmentStatus.APPLIED.name()) >= 1
        );
    }
}
