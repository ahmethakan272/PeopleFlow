
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.example.peopleflow.dto.response.HolidayResponseDto;
import org.example.peopleflow.repository.HolidayRepository;
import org.example.peopleflow.repository.impl.HolidayRepositoryImp;
import org.example.peopleflow.service.HolidayService;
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
@Import({
        HolidayService.class,
        HolidayRepositoryImp.class
})
class HolidayServiceIntegrationTest {

    @Autowired
    private HolidayService holidayService;

    // Create

    @Test
    void createHoliday_shouldCreateHoliday() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        assertNotNull(created.getId());
        assertEquals("Test Holiday", created.getName());
        assertEquals(LocalDate.of(2025, 1, 1), created.getStartDate());
        assertEquals(LocalDate.of(2025, 1, 3), created.getEndDate());
        assertTrue(created.isOfficialHoliday());
        assertTrue(created.isActive());
    }

    @Test
    void createHoliday_shouldThrowExceptionWhenStartDateIsNull() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setStartDate(null);

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.createHoliday(dto)
        );
    }

    @Test
    void createHoliday_shouldThrowExceptionWhenEndDateIsNull() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setEndDate(null);

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.createHoliday(dto)
        );
    }

    @Test
    void createHoliday_shouldThrowExceptionWhenEndDateIsBeforeStartDate() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto(
                "Invalid Holiday",
                LocalDate.of(2025, 1, 5),
                LocalDate.of(2025, 1, 1),
                true,
                "Test description",
                true
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.createHoliday(dto)
        );
    }

    // Get All

    @Test
    void getAllHolidays_shouldReturnAllHolidays() {
        holidayService.createHoliday(createCreateDto());
        holidayService.createHoliday(createCreateDto());

        assertEquals(2, holidayService.getAllHolidays().size());
    }

    @Test
    void getAllHolidays_shouldReturnEmptyListWhenNoHolidaysExist() {
        assertTrue(holidayService.getAllHolidays().isEmpty());
    }

    // Get By ID

    @Test
    void getHolidayById_shouldReturnHoliday() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        HolidayResponseDto found =
                holidayService.getHolidayById(created.getId());

        assertEquals(created.getId(), found.getId());
        assertEquals(created.getName(), found.getName());
    }

    @Test
    void getHolidayById_shouldThrowExceptionWhenNotFound() {
        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.getHolidayById(99999L)
        );
    }

    // Search By Name

    @Test
    void searchByName_shouldReturnMatchingHolidays() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setName("Summer Holiday");

        holidayService.createHoliday(dto);

        assertEquals(1, holidayService.searchByName("Summer").size());
    }

    @Test
    void searchByName_shouldReturnEmptyListWhenNoMatchExists() {
        holidayService.createHoliday(createCreateDto());

        assertTrue(holidayService.searchByName("Unknown").isEmpty());
    }

    // Get By Start Date Between

    @Test
    void getHolidaysByStartDateBetween_shouldReturnMatchingHolidays() {
        holidayService.createHoliday(createCreateDto());

        assertEquals(
                1,
                holidayService.getHolidaysByStartDateBetween(
                        LocalDate.of(2025, 1, 1),
                        LocalDate.of(2025, 1, 10)
                ).size()
        );
    }

    @Test
    void getHolidaysByStartDateBetween_shouldThrowExceptionWhenDateRangeIsInvalid() {
        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.getHolidaysByStartDateBetween(
                        LocalDate.of(2025, 1, 10),
                        LocalDate.of(2025, 1, 1)
                )
        );
    }

    // Get By Date Range

    @Test
    void getHolidaysByDateRange_shouldReturnMatchingHolidays() {
        holidayService.createHoliday(createCreateDto());

        assertEquals(
                1,
                holidayService.getHolidaysByDateRange(
                        LocalDate.of(2025, 1, 2),
                        LocalDate.of(2025, 1, 5)
                ).size()
        );
    }

    @Test
    void getHolidaysByDateRange_shouldReturnEmptyListWhenNoMatchExists() {
        holidayService.createHoliday(createCreateDto());

        assertTrue(
                holidayService.getHolidaysByDateRange(
                        LocalDate.of(2025, 2, 1),
                        LocalDate.of(2025, 2, 10)
                ).isEmpty()
        );
    }

    // Get By Official Holiday

    @Test
    void getHolidaysByOfficialHoliday_shouldReturnMatchingHolidays() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setOfficialHoliday(true);

        holidayService.createHoliday(dto);

        assertEquals(
                1,
                holidayService.getHolidaysByOfficialHoliday(true).size()
        );
    }

    @Test
    void getHolidaysByOfficialHoliday_shouldReturnEmptyListWhenNoMatchExists() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setOfficialHoliday(true);

        holidayService.createHoliday(dto);

        assertTrue(
                holidayService.getHolidaysByOfficialHoliday(false).isEmpty()
        );
    }

    // Get By Active

    @Test
    void getHolidaysByActive_shouldReturnMatchingHolidays() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setActive(true);

        holidayService.createHoliday(dto);

        assertEquals(
                1,
                holidayService.getHolidaysByActive(true).size()
        );
    }

    @Test
    void getHolidaysByActive_shouldReturnEmptyListWhenNoMatchExists() {
        HolidayCreateRequestDto dto = createCreateDto();
        dto.setActive(true);

        holidayService.createHoliday(dto);

        assertTrue(holidayService.getHolidaysByActive(false).isEmpty());
    }

    // Update

    @Test
    void updateHoliday_shouldUpdateHoliday() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        HolidayUpdateRequestDto updateDto = createUpdateDto();

        HolidayResponseDto updated =
                holidayService.updateHoliday(created.getId(), updateDto);

        assertEquals(created.getId(), updated.getId());
        assertEquals("Updated Holiday", updated.getName());
        assertEquals(
                LocalDate.of(2025, 2, 1),
                updated.getStartDate()
        );
        assertEquals(
                LocalDate.of(2025, 2, 5),
                updated.getEndDate()
        );
        assertFalse(updated.isOfficialHoliday());
        assertFalse(updated.isActive());
    }

    @Test
    void updateHoliday_shouldThrowExceptionWhenHolidayDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.updateHoliday(
                        99999L,
                        createUpdateDto()
                )
        );
    }

    @Test
    void updateHoliday_shouldThrowExceptionWhenStartDateIsNull() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        HolidayUpdateRequestDto dto = createUpdateDto();
        dto.setStartDate(null);

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.updateHoliday(created.getId(), dto)
        );
    }

    @Test
    void updateHoliday_shouldThrowExceptionWhenEndDateIsNull() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        HolidayUpdateRequestDto dto = createUpdateDto();
        dto.setEndDate(null);

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.updateHoliday(created.getId(), dto)
        );
    }

    @Test
    void updateHoliday_shouldThrowExceptionWhenEndDateIsBeforeStartDate() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto(
                "Invalid Holiday",
                LocalDate.of(2025, 2, 10),
                LocalDate.of(2025, 2, 1),
                true,
                "Invalid date range",
                true
        );

        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.updateHoliday(created.getId(), dto)
        );
    }

    // Delete By ID

    @Test
    void deleteHoliday_shouldDeleteHoliday() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        holidayService.deleteHoliday(created.getId());

        assertFalse(holidayService.existsById(created.getId()));
    }

    @Test
    void deleteHoliday_shouldThrowExceptionWhenHolidayDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> holidayService.deleteHoliday(99999L)
        );
    }

    // Delete All

    @Test
    void deleteAllHolidays_shouldDeleteAllHolidays() {
        holidayService.createHoliday(createCreateDto());
        holidayService.createHoliday(createCreateDto());

        holidayService.deleteAllHolidays();

        assertEquals(0L, holidayService.countHolidays());
    }

    // Exists By ID

    @Test
    void existsById_shouldReturnTrueWhenHolidayExists() {
        HolidayResponseDto created =
                holidayService.createHoliday(createCreateDto());

        assertTrue(holidayService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenHolidayDoesNotExist() {
        assertFalse(holidayService.existsById(99999L));
    }

    // Count

    @Test
    void countHolidays_shouldReturnCorrectCount() {
        holidayService.createHoliday(createCreateDto());
        holidayService.createHoliday(createCreateDto());

        assertEquals(2L, holidayService.countHolidays());
    }

    // Helper Methods

    private HolidayCreateRequestDto createCreateDto() {
        return new HolidayCreateRequestDto(
                "Test Holiday " + UUID.randomUUID(),
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 3),
                true,
                "Test holiday description",
                true
        );
    }

    private HolidayUpdateRequestDto createUpdateDto() {
        return new HolidayUpdateRequestDto(
                "Updated Holiday",
                LocalDate.of(2025, 2, 1),
                LocalDate.of(2025, 2, 5),
                false,
                "Updated description",
                false
        );
    }
}
