 package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.example.peopleflow.dto.response.HolidayResponseDto;
import org.example.peopleflow.entity.Holiday;

public class HolidayMapper {

    public static Holiday toEntity(HolidayCreateRequestDto dto) {

        Holiday holiday = new Holiday();

        holiday.setName(dto.getName());
        holiday.setStartDate(dto.getStartDate());
        holiday.setEndDate(dto.getEndDate());
        holiday.setOfficialHoliday(dto.isOfficialHoliday());
        holiday.setDescription(dto.getDescription());
        holiday.setActive(dto.isActive());

        return holiday;
    }

    public static void updateEntity(
            HolidayUpdateRequestDto dto,
            Holiday holiday) {

        holiday.setName(dto.getName());
        holiday.setStartDate(dto.getStartDate());
        holiday.setEndDate(dto.getEndDate());
        holiday.setOfficialHoliday(dto.isOfficialHoliday());
        holiday.setDescription(dto.getDescription());
        holiday.setActive(dto.isActive());
    }

    public static HolidayResponseDto toResponseDto(Holiday holiday) {

        return new HolidayResponseDto(
                holiday.getId(),
                holiday.getName(),
                holiday.getStartDate(),
                holiday.getEndDate(),
                holiday.isOfficialHoliday(),
                holiday.getDescription(),
                holiday.isActive(),
                holiday.getCreatedAt(),
                holiday.getUpdatedAt()
        );
    }
}
