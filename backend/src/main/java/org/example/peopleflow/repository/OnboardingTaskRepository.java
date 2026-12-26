package org.example.peopleflow.repository;

import org.example.peopleflow.entity.OnboardingTask;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface OnboardingTaskRepository {

    OnboardingTask save(OnboardingTask task);

    List<OnboardingTask> findAll();

    Optional<OnboardingTask> findById(Long id);

    List<OnboardingTask> findByEmployeeId(Long employeeId);

    List<OnboardingTask> findByAssignedById(Long assignedById);

    List<OnboardingTask> findByStatus(String status);

    List<OnboardingTask> findByType(String type);

    List<OnboardingTask> findByEmployeeIdAndStatus(Long employeeId, String status);

    List<OnboardingTask> findByDueDate(LocalDate dueDate);

    List<OnboardingTask> findByDueDateBetween(LocalDate startDate, LocalDate endDate);

    List<OnboardingTask> findOverdueTasks(LocalDate date);

    List<OnboardingTask> findByEmployeeIdAndType(Long employeeId, String type);

    OnboardingTask update(OnboardingTask task);

    void deleteById(Long id);

    void delete(OnboardingTask task);

    void deleteAll();

    boolean existsById(Long id);

    long count();

    long countByEmployeeId(Long employeeId);

    long countByEmployeeIdAndStatus(Long employeeId, String status);
}