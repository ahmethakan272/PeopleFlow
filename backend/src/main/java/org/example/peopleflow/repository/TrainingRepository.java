package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Training;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TrainingRepository {

    Training save(Training training);

    List<Training> findAll();

    Optional<Training> findById(Long id);

    List<Training> findByTitleContaining(String title);

    List<Training> findByEmployeeId(Long employeeId);

    List<Training> findByStatus(String status);

    List<Training> findByProvider(String provider);

    List<Training> findByInstructor(String instructor);

    List<Training> findByStartDate(LocalDate startDate);

    List<Training> findByStartDateBetween(LocalDate startDate, LocalDate endDate);

    List<Training> findByEmployeeIdAndStatus(Long employeeId, String status);

    Training update(Training training);

    void deleteById(Long id);

    void delete(Training training);

    void deleteAll();

    boolean existsById(Long id);

    long count();

    long countByEmployeeId(Long employeeId);

    long countByStatus(String status);
}