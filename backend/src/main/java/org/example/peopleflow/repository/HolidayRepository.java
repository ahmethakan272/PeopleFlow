package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Holiday;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface HolidayRepository {

    Holiday save(Holiday holiday);

    List<Holiday> findAll();

    Optional<Holiday> findById(Long id);

    List<Holiday> findByNameContaining(String name);

    List<Holiday> findByStartDateBetween(LocalDate startDate, LocalDate endDate);

    List<Holiday> findByDateRange(LocalDate startDate, LocalDate endDate);

    List<Holiday> findByOfficialHoliday(boolean officialHoliday);

    List<Holiday> findByActive(boolean active);

    Holiday update(Holiday holiday);

    void deleteById(Long id);

    void delete(Holiday holiday);

    void deleteAll();

    boolean existsById(Long id);

    long count();
}