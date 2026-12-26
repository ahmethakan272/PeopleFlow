package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Recruitment;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface RecruitmentRepository {

    Recruitment save(Recruitment recruitment);

    List<Recruitment> findAll();

    Optional<Recruitment> findById(Long id);

    List<Recruitment> findByEmail(String email);

    List<Recruitment> findByCandidateFirstNameContaining(String firstName);

    List<Recruitment> findByCandidateLastNameContaining(String lastName);

    List<Recruitment> findByStatus(String status);

    List<Recruitment> findByPositionId(Long positionId);

    List<Recruitment> findByReviewerId(Long reviewerId);

    List<Recruitment> findByApplicationDate(LocalDate applicationDate);

    List<Recruitment> findByApplicationDateBetween(
            LocalDate startDate, LocalDate endDate);

    List<Recruitment> findByInterviewDate(LocalDate interviewDate);

    List<Recruitment> findByStatusAndPositionId(String status, Long positionId);

    Recruitment update(Recruitment recruitment);

    void deleteById(Long id);

    void delete(Recruitment recruitment);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByEmail(String email);

    long count();

    long countByStatus(String status);
}