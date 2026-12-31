
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.dto.response.RecruitmentResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.RecruitmentStatus;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PositionRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.PositionRepositoryImp;
import org.example.peopleflow.repository.impl.RecruitmentRepositoryImp;
import org.example.peopleflow.service.RecruitmentService;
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
        RecruitmentService.class,
        RecruitmentRepositoryImp.class,
        PositionRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class RecruitmentServiceIntegrationTest {

    @Autowired
    private RecruitmentService recruitmentService;

    @Autowired
    private PositionRepository positionRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    // CREATE

    @Test
    void createRecruitment_shouldCreateRecruitment() {
        RecruitmentResponseDto result = createRecruitment();

        assertNotNull(result.getId());
        assertEquals("Ahmet", result.getCandidateFirstName());
        assertEquals(RecruitmentStatus.APPLIED, result.getStatus());
        assertNotNull(result.getPositionId());
    }

    @Test
    void createRecruitment_shouldThrowException_whenEmailAlreadyExists() {
        RecruitmentResponseDto recruitment = createRecruitment();

        RecruitmentCreateRequestDto dto = createCreateDto(
                recruitment.getEmail(),
                createPosition().getId(),
                null
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.createRecruitment(dto));
    }

    @Test
    void createRecruitment_shouldThrowException_whenPositionDoesNotExist() {
        RecruitmentCreateRequestDto dto = createCreateDto(
                uniqueEmail(),
                999999L,
                null
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.createRecruitment(dto));
    }

    @Test
    void createRecruitment_shouldThrowException_whenReviewerDoesNotExist() {
        Position position = createPosition();

        RecruitmentCreateRequestDto dto = createCreateDto(
                uniqueEmail(),
                position.getId(),
                999999L
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.createRecruitment(dto));
    }

    @Test
    void createRecruitment_shouldAllowNullReviewer() {
        RecruitmentResponseDto result = createRecruitment();

        assertNull(result.getReviewerId());
        assertNull(result.getReviewerName());
    }

    // READ

    @Test
    void getAllRecruitments_shouldReturnAllRecruitments() {
        createRecruitment();
        createRecruitment();

        List<RecruitmentResponseDto> result =
                recruitmentService.getAllRecruitments();

        assertEquals(2, result.size());
    }

    @Test
    void getRecruitmentById_shouldReturnRecruitment() {
        RecruitmentResponseDto created = createRecruitment();

        RecruitmentResponseDto result =
                recruitmentService.getRecruitmentById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals(created.getEmail(), result.getEmail());
    }

    @Test
    void getRecruitmentById_shouldThrowException_whenNotFound() {
        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.getRecruitmentById(999999L));
    }

    @Test
    void getRecruitmentsByEmail_shouldReturnMatchingRecruitments() {
        RecruitmentResponseDto created = createRecruitment();

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByEmail(created.getEmail());

        assertEquals(1, result.size());
        assertEquals(created.getEmail(), result.get(0).getEmail());
    }

    @Test
    void searchByCandidateFirstName_shouldReturnMatchingRecruitments() {
        createRecruitment();

        List<RecruitmentResponseDto> result =
                recruitmentService.searchByCandidateFirstName("Ahm");

        assertEquals(1, result.size());
    }

    @Test
    void searchByCandidateLastName_shouldReturnMatchingRecruitments() {
        createRecruitment();

        List<RecruitmentResponseDto> result =
                recruitmentService.searchByCandidateLastName("Yıl");

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByStatus_shouldReturnMatchingRecruitments() {
        createRecruitment();

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByStatus(
                        RecruitmentStatus.APPLIED.name()
                );

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByPositionId_shouldReturnMatchingRecruitments() {
        Position position = createPosition();
        createRecruitment(position, null);

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByPositionId(position.getId());

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByReviewerId_shouldReturnMatchingRecruitments() {
        Employee reviewer = createEmployee();
        createRecruitment(createPosition(), reviewer);

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByReviewerId(reviewer.getId());

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByApplicationDate_shouldReturnMatchingRecruitments() {
        LocalDate applicationDate = LocalDate.of(2025, 6, 15);
        createRecruitmentWithDates(applicationDate, null);

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByApplicationDate(applicationDate);

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByApplicationDateBetween_shouldReturnMatchingRecruitments() {
        createRecruitmentWithDates(
                LocalDate.of(2025, 6, 15),
                null
        );

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByApplicationDateBetween(
                        LocalDate.of(2025, 6, 1),
                        LocalDate.of(2025, 6, 30)
                );

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByApplicationDateBetween_shouldThrowException_whenDatesAreNull() {
        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.getRecruitmentsByApplicationDateBetween(
                        null,
                        LocalDate.now()
                ));
    }

    @Test
    void getRecruitmentsByApplicationDateBetween_shouldThrowException_whenStartDateIsAfterEndDate() {
        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.getRecruitmentsByApplicationDateBetween(
                        LocalDate.of(2025, 6, 30),
                        LocalDate.of(2025, 6, 1)
                ));
    }

    @Test
    void getRecruitmentsByInterviewDate_shouldReturnMatchingRecruitments() {
        LocalDate interviewDate = LocalDate.of(2025, 7, 1);
        createRecruitmentWithDates(
                LocalDate.of(2025, 6, 15),
                interviewDate
        );

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByInterviewDate(interviewDate);

        assertEquals(1, result.size());
    }

    @Test
    void getRecruitmentsByStatusAndPositionId_shouldReturnMatchingRecruitments() {
        Position position = createPosition();
        createRecruitment(position, null);

        List<RecruitmentResponseDto> result =
                recruitmentService.getRecruitmentsByStatusAndPositionId(
                        RecruitmentStatus.APPLIED.name(),
                        position.getId()
                );

        assertEquals(1, result.size());
    }

    // UPDATE

    @Test
    void updateRecruitment_shouldUpdateRecruitment() {
        RecruitmentResponseDto created = createRecruitment();

        RecruitmentUpdateRequestDto dto = createUpdateDto(
                uniqueEmail(),
                created.getPositionId(),
                null
        );

        RecruitmentResponseDto result =
                recruitmentService.updateRecruitment(created.getId(), dto);

        assertEquals("Mehmet", result.getCandidateFirstName());
        assertEquals(dto.getEmail(), result.getEmail());
        assertEquals(RecruitmentStatus.INTERVIEW_SCHEDULED.name(),
                result.getStatus().name());
    }

    @Test
    void updateRecruitment_shouldThrowException_whenRecruitmentDoesNotExist() {
        RecruitmentUpdateRequestDto dto = createUpdateDto(
                uniqueEmail(),
                createPosition().getId(),
                null
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.updateRecruitment(999999L, dto));
    }

    @Test
    void updateRecruitment_shouldThrowException_whenEmailBelongsToAnotherRecruitment() {
        RecruitmentResponseDto first = createRecruitment();
        RecruitmentResponseDto second = createRecruitment();

        RecruitmentUpdateRequestDto dto = createUpdateDto(
                first.getEmail(),
                second.getPositionId(),
                null
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.updateRecruitment(second.getId(), dto));
    }

    @Test
    void updateRecruitment_shouldThrowException_whenPositionDoesNotExist() {
        RecruitmentResponseDto created = createRecruitment();

        RecruitmentUpdateRequestDto dto = createUpdateDto(
                uniqueEmail(),
                999999L,
                null
        );

        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.updateRecruitment(created.getId(), dto));
    }

    // DELETE

    @Test
    void deleteRecruitment_shouldDeleteRecruitment() {
        RecruitmentResponseDto created = createRecruitment();

        recruitmentService.deleteRecruitment(created.getId());

        assertFalse(recruitmentService.existsById(created.getId()));
    }

    @Test
    void deleteRecruitment_shouldThrowException_whenRecruitmentDoesNotExist() {
        assertThrows(IllegalArgumentException.class,
                () -> recruitmentService.deleteRecruitment(999999L));
    }

    @Test
    void deleteAllRecruitments_shouldDeleteAllRecruitments() {
        createRecruitment();
        createRecruitment();

        recruitmentService.deleteAllRecruitments();

        assertEquals(0, recruitmentService.countRecruitments());
    }

    // EXISTS AND COUNT

    @Test
    void existsById_shouldReturnTrue_whenRecruitmentExists() {
        RecruitmentResponseDto created = createRecruitment();

        assertTrue(recruitmentService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalse_whenRecruitmentDoesNotExist() {
        assertFalse(recruitmentService.existsById(999999L));
    }

    @Test
    void existsByEmail_shouldReturnTrue_whenEmailExists() {
        RecruitmentResponseDto created = createRecruitment();

        assertTrue(recruitmentService.existsByEmail(created.getEmail()));
    }

    @Test
    void existsByEmail_shouldReturnFalse_whenEmailDoesNotExist() {
        assertFalse(recruitmentService.existsByEmail(uniqueEmail()));
    }

    @Test
    void countRecruitments_shouldReturnTotalCount() {
        createRecruitment();
        createRecruitment();

        assertEquals(2, recruitmentService.countRecruitments());
    }

    @Test
    void countRecruitmentsByStatus_shouldReturnMatchingCount() {
        createRecruitment();

        assertEquals(1, recruitmentService.countRecruitmentsByStatus(
                RecruitmentStatus.APPLIED.name()
        ));
    }

    // HELPER METHODS

    private RecruitmentResponseDto createRecruitment() {
        return createRecruitment(createPosition(), null);
    }

    private RecruitmentResponseDto createRecruitment(
            Position position,
            Employee reviewer
    ) {
        RecruitmentCreateRequestDto dto = createCreateDto(
                uniqueEmail(),
                position.getId(),
                reviewer == null ? null : reviewer.getId()
        );

        return recruitmentService.createRecruitment(dto);
    }

    private RecruitmentResponseDto createRecruitmentWithDates(
            LocalDate applicationDate,
            LocalDate interviewDate
    ) {
        Position position = createPosition();

        RecruitmentCreateRequestDto dto = createCreateDto(
                uniqueEmail(),
                position.getId(),
                null
        );

        dto.setApplicationDate(applicationDate);
        dto.setInterviewDate(interviewDate);

        return recruitmentService.createRecruitment(dto);
    }

    private RecruitmentCreateRequestDto createCreateDto(
            String email,
            Long positionId,
            Long reviewerId
    ) {
        return new RecruitmentCreateRequestDto(
                "Ahmet",
                "Yılmaz",
                email,
                "5551234567",
                "Software Developer",
                LocalDate.of(2025, 6, 15),
                LocalDate.of(2025, 7, 1),
                RecruitmentStatus.APPLIED,
                "Test notes",
                positionId,
                reviewerId
        );
    }

    private RecruitmentUpdateRequestDto createUpdateDto(
            String email,
            Long positionId,
            Long reviewerId
    ) {
        return new RecruitmentUpdateRequestDto(
                "Mehmet",
                "Demir",
                email,
                "5559876543",
                "Backend Developer",
                LocalDate.of(2025, 6, 20),
                LocalDate.of(2025, 7, 5),
                RecruitmentStatus.INTERVIEW_SCHEDULED,
                "Updated notes",
                positionId,
                reviewerId
        );
    }

    private Position createPosition() {
        String unique = UUID.randomUUID().toString();

        Position position = new Position(
                "Position-" + unique.substring(0, 8),
                "Test position"
        );

        return positionRepository.save(position);
    }

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        Employee employee = new Employee();
        employee.setFirstName("Test");
        employee.setLastName("Reviewer");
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

    private String uniqueEmail() {
        return UUID.randomUUID().toString().substring(0, 8) + "@test.com";
    }
}
