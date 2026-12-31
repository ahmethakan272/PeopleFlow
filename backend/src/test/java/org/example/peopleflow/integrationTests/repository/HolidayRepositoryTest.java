
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Holiday;
import org.example.peopleflow.repository.HolidayRepository;
import org.example.peopleflow.repository.impl.HolidayRepositoryImp;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(HolidayRepositoryImp.class)
class HolidayRepositoryTest {

    @Autowired
    private HolidayRepository holidayRepository;

    private Holiday createHoliday() {
        String unique = UUID.randomUUID().toString();

        Holiday holiday = new Holiday();
        holiday.setName("Test Holiday " + unique);
        holiday.setStartDate(LocalDate.of(2025, 1, 1));
        holiday.setEndDate(LocalDate.of(2025, 1, 3));
        holiday.setOfficialHoliday(true);
        holiday.setDescription("Test description");
        holiday.setActive(true);

        return holiday;
    }

    @Test
    void save_shouldSaveHoliday() {
        Holiday holiday = createHoliday();

        Holiday saved = holidayRepository.save(holiday);

        assertNotNull(saved.getId());
        assertEquals(holiday.getName(), saved.getName());
        assertNotNull(saved.getCreatedAt());
    }

    @Test
    void findAll_shouldReturnAllHolidays() {
        holidayRepository.save(createHoliday());
        holidayRepository.save(createHoliday());

        List<Holiday> holidays = holidayRepository.findAll();

        assertEquals(2, holidays.size());
    }

    @Test
    void findById_shouldReturnHolidayWhenExists() {
        Holiday saved = holidayRepository.save(createHoliday());

        Optional<Holiday> result =
                holidayRepository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        Optional<Holiday> result =
                holidayRepository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByNameContaining_shouldReturnMatchingHolidays() {
        Holiday holiday = createHoliday();
        holiday.setName("Ramadan Holiday");

        holidayRepository.save(holiday);

        List<Holiday> result =
                holidayRepository.findByNameContaining("ramadan");

        assertEquals(1, result.size());
        assertEquals("Ramadan Holiday", result.get(0).getName());
    }

    @Test
    void findByNameContaining_shouldReturnEmptyWhenNoMatch() {
        List<Holiday> result =
                holidayRepository.findByNameContaining("NonExisting");

        assertTrue(result.isEmpty());
    }

    @Test
    void findByStartDateBetween_shouldReturnMatchingHolidays() {
        Holiday holiday = createHoliday();
        holiday.setStartDate(LocalDate.of(2025, 5, 10));

        holidayRepository.save(holiday);

        List<Holiday> result =
                holidayRepository.findByStartDateBetween(
                        LocalDate.of(2025, 5, 1),
                        LocalDate.of(2025, 5, 31)
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByStartDateBetween_shouldReturnEmptyWhenNoMatch() {
        holidayRepository.save(createHoliday());

        List<Holiday> result =
                holidayRepository.findByStartDateBetween(
                        LocalDate.of(2026, 1, 1),
                        LocalDate.of(2026, 12, 31)
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByDateRange_shouldReturnOverlappingHolidays() {
        Holiday holiday = createHoliday();
        holiday.setStartDate(LocalDate.of(2025, 6, 10));
        holiday.setEndDate(LocalDate.of(2025, 6, 15));

        holidayRepository.save(holiday);

        List<Holiday> result =
                holidayRepository.findByDateRange(
                        LocalDate.of(2025, 6, 12),
                        LocalDate.of(2025, 6, 20)
                );

        assertEquals(1, result.size());
    }

    @Test
    void findByDateRange_shouldReturnEmptyWhenNoOverlap() {
        holidayRepository.save(createHoliday());

        List<Holiday> result =
                holidayRepository.findByDateRange(
                        LocalDate.of(2026, 1, 1),
                        LocalDate.of(2026, 1, 10)
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findByOfficialHoliday_shouldReturnMatchingHolidays() {
        Holiday holiday = createHoliday();
        holiday.setOfficialHoliday(false);

        holidayRepository.save(holiday);

        List<Holiday> result =
                holidayRepository.findByOfficialHoliday(false);

        assertEquals(1, result.size());
    }

    @Test
    void findByOfficialHoliday_shouldReturnEmptyWhenNoMatch() {
        List<Holiday> result =
                holidayRepository.findByOfficialHoliday(false);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByActive_shouldReturnMatchingHolidays() {
        Holiday holiday = createHoliday();
        holiday.setActive(false);

        holidayRepository.save(holiday);

        List<Holiday> result =
                holidayRepository.findByActive(false);

        assertEquals(1, result.size());
    }

    @Test
    void findByActive_shouldReturnEmptyWhenNoMatch() {
        List<Holiday> result =
                holidayRepository.findByActive(false);

        assertTrue(result.isEmpty());
    }

    @Test
    void update_shouldUpdateHoliday() {
        Holiday holiday = holidayRepository.save(createHoliday());

        holiday.setName("Updated Holiday");

        Holiday updated = holidayRepository.update(holiday);

        assertEquals("Updated Holiday", updated.getName());
    }

    @Test
    void deleteById_shouldDeleteHoliday() {
        Holiday holiday = holidayRepository.save(createHoliday());

        holidayRepository.deleteById(holiday.getId());

        assertFalse(
                holidayRepository.existsById(holiday.getId())
        );
    }

    @Test
    void deleteById_shouldDoNothingWhenHolidayNotExists() {
        assertDoesNotThrow(
                () -> holidayRepository.deleteById(-1L)
        );
    }

    @Test
    void delete_shouldDeleteHoliday() {
        Holiday holiday = holidayRepository.save(createHoliday());

        holidayRepository.delete(holiday);

        assertFalse(
                holidayRepository.existsById(holiday.getId())
        );
    }

    @Test
    void deleteAll_shouldDeleteAllHolidays() {
        holidayRepository.save(createHoliday());
        holidayRepository.save(createHoliday());

        holidayRepository.deleteAll();

        assertEquals(0, holidayRepository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Holiday holiday = holidayRepository.save(createHoliday());

        assertTrue(
                holidayRepository.existsById(holiday.getId())
        );
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(holidayRepository.existsById(-1L));
    }

    @Test
    void count_shouldReturnHolidayCount() {
        holidayRepository.save(createHoliday());
        holidayRepository.save(createHoliday());

        assertEquals(2, holidayRepository.count());
    }
}
