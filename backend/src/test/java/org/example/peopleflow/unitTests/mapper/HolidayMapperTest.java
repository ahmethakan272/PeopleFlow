
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.example.peopleflow.dto.response.HolidayResponseDto;
import org.example.peopleflow.entity.Holiday;
import org.example.peopleflow.mapper.HolidayMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class HolidayMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        HolidayCreateRequestDto dto = new HolidayCreateRequestDto();

        dto.setName("New Year");
        dto.setStartDate(LocalDate.of(2026, 1, 1));
        dto.setEndDate(LocalDate.of(2026, 1, 1));
        dto.setOfficialHoliday(true);
        dto.setDescription("New Year holiday");
        dto.setActive(true);

        Holiday holiday = HolidayMapper.toEntity(dto);

        assertEquals(dto.getName(), holiday.getName());
        assertEquals(dto.getStartDate(), holiday.getStartDate());
        assertEquals(dto.getEndDate(), holiday.getEndDate());
        assertEquals(dto.isOfficialHoliday(), holiday.isOfficialHoliday());
        assertEquals(dto.getDescription(), holiday.getDescription());
        assertEquals(dto.isActive(), holiday.isActive());
    }

    @Test
    void shouldUpdateExistingEntity() {
        HolidayUpdateRequestDto dto = new HolidayUpdateRequestDto();

        dto.setName("Updated Holiday");
        dto.setStartDate(LocalDate.of(2026, 5, 1));
        dto.setEndDate(LocalDate.of(2026, 5, 2));
        dto.setOfficialHoliday(false);
        dto.setDescription("Updated description");
        dto.setActive(false);

        Holiday holiday = new Holiday();

        HolidayMapper.updateEntity(dto, holiday);

        assertEquals(dto.getName(), holiday.getName());
        assertEquals(dto.getStartDate(), holiday.getStartDate());
        assertEquals(dto.getEndDate(), holiday.getEndDate());
        assertEquals(dto.isOfficialHoliday(), holiday.isOfficialHoliday());
        assertEquals(dto.getDescription(), holiday.getDescription());
        assertEquals(dto.isActive(), holiday.isActive());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Holiday holiday = new Holiday();

        holiday.setId(1L);
        holiday.setName("Republic Day");
        holiday.setStartDate(LocalDate.of(2026, 10, 29));
        holiday.setEndDate(LocalDate.of(2026, 10, 29));
        holiday.setOfficialHoliday(true);
        holiday.setDescription("National holiday");
        holiday.setActive(true);

        HolidayResponseDto dto = HolidayMapper.toResponseDto(holiday);

        assertEquals(1L, dto.getId());
        assertEquals("Republic Day", dto.getName());
        assertEquals(holiday.getStartDate(), dto.getStartDate());
        assertEquals(holiday.getEndDate(), dto.getEndDate());
        assertEquals(holiday.isOfficialHoliday(), dto.isOfficialHoliday());
        assertEquals("National holiday", dto.getDescription());
        assertEquals(holiday.isActive(), dto.isActive());

        assertEquals(holiday.getCreatedAt(), dto.getCreatedAt());
        assertEquals(holiday.getUpdatedAt(), dto.getUpdatedAt());
    }

    @Test
    void shouldUseDefaultValuesWhenHolidayIsCreated() {
        Holiday holiday = new Holiday();

        assertTrue(holiday.isOfficialHoliday());
        assertTrue(holiday.isActive());
    }
}
