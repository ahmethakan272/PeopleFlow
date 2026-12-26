package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.HolidayCreateRequestDto;
import org.example.peopleflow.dto.request.HolidayUpdateRequestDto;
import org.example.peopleflow.dto.response.HolidayResponseDto;
import org.example.peopleflow.entity.Holiday;
import org.example.peopleflow.mapper.HolidayMapper;
import org.example.peopleflow.repository.HolidayRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class HolidayService {

    private final HolidayRepository holidayRepository;

    public HolidayService(HolidayRepository holidayRepository) {
        this.holidayRepository = holidayRepository;
    }

    // Create
    public HolidayResponseDto createHoliday(HolidayCreateRequestDto dto) {
        validateDateRange(dto.getStartDate(), dto.getEndDate());

        Holiday holiday = HolidayMapper.toEntity(dto);

        return HolidayMapper.toResponseDto(
                holidayRepository.save(holiday)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> getAllHolidays() {
        return holidayRepository.findAll()
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public HolidayResponseDto getHolidayById(Long id) {
        return HolidayMapper.toResponseDto(findHoliday(id));
    }

    // Search By Name
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> searchByName(String name) {
        return holidayRepository.findByNameContaining(name)
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Find By Start Date Between
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> getHolidaysByStartDateBetween(
            LocalDate startDate,
            LocalDate endDate) {

        validateDateRange(startDate, endDate);

        return holidayRepository.findByStartDateBetween(startDate, endDate)
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Find By Date Range
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> getHolidaysByDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        validateDateRange(startDate, endDate);

        return holidayRepository.findByDateRange(startDate, endDate)
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Find By Official Holiday
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> getHolidaysByOfficialHoliday(
            boolean officialHoliday) {

        return holidayRepository.findByOfficialHoliday(officialHoliday)
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Find By Active
    @Transactional(readOnly = true)
    public List<HolidayResponseDto> getHolidaysByActive(boolean active) {
        return holidayRepository.findByActive(active)
                .stream()
                .map(HolidayMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public HolidayResponseDto updateHoliday(
            Long id,
            HolidayUpdateRequestDto dto) {

        Holiday holiday = findHoliday(id);

        validateDateRange(dto.getStartDate(), dto.getEndDate());

        HolidayMapper.updateEntity(dto, holiday);

        return HolidayMapper.toResponseDto(
                holidayRepository.update(holiday)
        );
    }

    // Delete By ID
    public void deleteHoliday(Long id) {
        findHoliday(id);
        holidayRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllHolidays() {
        holidayRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return holidayRepository.existsById(id);
    }

    // Count
    @Transactional(readOnly = true)
    public long countHolidays() {
        return holidayRepository.count();
    }

    // Helper: Find Holiday
    private Holiday findHoliday(Long id) {
        return holidayRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Holiday not found with ID: " + id
                ));
    }

    // Helper: Validate Date Range
    private void validateDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException(
                    "Start date and end date cannot be null."
            );
        }

        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException(
                    "End date cannot be before start date."
            );
        }
    }
}
