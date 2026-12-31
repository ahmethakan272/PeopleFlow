
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import org.example.peopleflow.dto.response.PositionResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.repository.impl.PositionRepositoryImp;
import org.example.peopleflow.service.PositionService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(
        replace = AutoConfigureTestDatabase.Replace.ANY
)
@Import({
        PositionService.class,
        PositionRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class PositionServiceIntegrationTest {

    @Autowired
    private PositionService positionService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // HELPERS

    private String uniqueTitle() {
        return "Position-" + UUID.randomUUID();
    }

    private PositionCreateRequestDto createCreateDto(String title) {
        return new PositionCreateRequestDto(
                title,
                "Test position description",
                true
        );
    }

    private PositionUpdateRequestDto createUpdateDto(String title) {
        return new PositionUpdateRequestDto(
                title,
                "Updated position description",
                false
        );
    }

    private PositionResponseDto createPosition() {
        return positionService.createPosition(
                createCreateDto(uniqueTitle())
        );
    }

    private Employee createEmployee(Position position) {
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
        employee.setPosition(position);

        return employeeRepository.save(employee);
    }

    // CREATE

    @Test
    void createPosition_shouldCreatePosition() {
        String title = uniqueTitle();

        PositionResponseDto result =
                positionService.createPosition(createCreateDto(title));

        assertNotNull(result.getId());
        assertEquals(title, result.getTitle());
        assertEquals("Test position description", result.getDescription());
        assertTrue(result.isActive());
    }

    @Test
    void createPosition_shouldThrowWhenTitleAlreadyExists() {
        String title = uniqueTitle();

        positionService.createPosition(createCreateDto(title));

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.createPosition(
                        createCreateDto(title)
                )
        );
    }

    // GET ALL

    @Test
    void getAllPositions_shouldReturnAllPositions() {
        positionService.createPosition(
                createCreateDto(uniqueTitle())
        );
        positionService.createPosition(
                createCreateDto(uniqueTitle())
        );

        assertEquals(2, positionService.getAllPositions().size());
    }

    // GET BY ID

    @Test
    void getPositionById_shouldReturnPosition() {
        PositionResponseDto created = createPosition();

        PositionResponseDto result =
                positionService.getPositionById(created.getId());

        assertEquals(created.getId(), result.getId());
        assertEquals(created.getTitle(), result.getTitle());

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.getPositionById(999L)
        );
    }

    // GET BY TITLE

    @Test
    void getPositionByTitle_shouldReturnPosition() {
        String title = uniqueTitle();

        positionService.createPosition(createCreateDto(title));

        PositionResponseDto result =
                positionService.getPositionByTitle(title);

        assertEquals(title, result.getTitle());

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.getPositionByTitle("Unknown Position")
        );
    }

    // SEARCH BY TITLE

    @Test
    void searchByTitle_shouldReturnMatchingPositions() {
        positionService.createPosition(
                createCreateDto("Software Developer")
        );
        positionService.createPosition(
                createCreateDto("Senior Software Developer")
        );
        positionService.createPosition(
                createCreateDto("Human Resources")
        );

        assertEquals(
                2,
                positionService.searchByTitle("Software").size()
        );
    }

    // GET BY ACTIVE STATUS

    @Test
    void getPositionsByActive_shouldReturnPositionsWithMatchingStatus() {
        PositionResponseDto activePosition = createPosition();

        PositionUpdateRequestDto updateDto =
                createUpdateDto(uniqueTitle());

        positionService.updatePosition(
                activePosition.getId(),
                updateDto
        );

        assertEquals(
                1,
                positionService.getPositionsByActive(false).size()
        );
        assertEquals(
                0,
                positionService.getPositionsByActive(true).size()
        );
    }

    // GET ALL ACTIVE

    @Test
    void getAllActivePositions_shouldReturnOnlyActivePositions() {
        positionService.createPosition(
                createCreateDto(uniqueTitle())
        );

        PositionResponseDto second = createPosition();

        positionService.updatePosition(
                second.getId(),
                createUpdateDto(uniqueTitle())
        );

        assertEquals(
                1,
                positionService.getAllActivePositions().size()
        );
    }

    // UPDATE

    @Test
    void updatePosition_shouldUpdatePosition() {
        PositionResponseDto created = createPosition();

        String updatedTitle = uniqueTitle();

        PositionResponseDto result =
                positionService.updatePosition(
                        created.getId(),
                        createUpdateDto(updatedTitle)
                );

        assertEquals(created.getId(), result.getId());
        assertEquals(updatedTitle, result.getTitle());
        assertEquals(
                "Updated position description",
                result.getDescription()
        );
        assertFalse(result.isActive());
    }

    @Test
    void updatePosition_shouldThrowWhenTitleAlreadyExists() {
        PositionResponseDto first = createPosition();
        PositionResponseDto second = createPosition();

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.updatePosition(
                        first.getId(),
                        createUpdateDto(second.getTitle())
                )
        );
    }

    // DELETE BY ID

    @Test
    void deletePosition_shouldDeletePosition() {
        PositionResponseDto created = createPosition();

        positionService.deletePosition(created.getId());

        assertFalse(
                positionService.existsById(created.getId())
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.deletePosition(999L)
        );
    }

    // DELETE ALL

    @Test
    void deleteAllPositions_shouldDeleteAllPositions() {
        createPosition();
        createPosition();

        positionService.deleteAllPositions();

        assertEquals(0L, positionService.countPositions());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnCorrectResult() {
        PositionResponseDto created = createPosition();

        assertTrue(
                positionService.existsById(created.getId())
        );

        assertFalse(
                positionService.existsById(999L)
        );
    }

    // EXISTS BY TITLE

    @Test
    void existsByTitle_shouldReturnCorrectResult() {
        String title = uniqueTitle();

        positionService.createPosition(createCreateDto(title));

        assertTrue(positionService.existsByTitle(title));
        assertFalse(positionService.existsByTitle("Unknown Position"));
    }

    // COUNT ALL

    @Test
    void countPositions_shouldReturnTotalCount() {
        createPosition();
        createPosition();

        assertEquals(2L, positionService.countPositions());
    }

    // COUNT BY ACTIVE STATUS

    @Test
    void countPositionsByActive_shouldReturnCorrectCount() {
        createPosition();

        PositionResponseDto second = createPosition();

        positionService.updatePosition(
                second.getId(),
                createUpdateDto(uniqueTitle())
        );

        assertEquals(
                1L,
                positionService.countPositionsByActive(true)
        );

        assertEquals(
                1L,
                positionService.countPositionsByActive(false)
        );
    }

    // COUNT EMPLOYEES BY POSITION ID

    @Test
    void countEmployeesByPositionId_shouldReturnEmployeeCount() {
        PositionResponseDto position = createPosition();

        createEmployee(
                new Position() {{
                    setId(position.getId());
                }}
        );

        assertEquals(
                1L,
                positionService.countEmployeesByPositionId(
                        position.getId()
                )
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> positionService.countEmployeesByPositionId(999L)
        );
    }
}
