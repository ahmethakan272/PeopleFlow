package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Attendance;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository {

    Attendance save(Attendance attendance);

    List<Attendance> findAll();

    Optional<Attendance> findById(Long id);

    List<Attendance> findByEmployeeId(Long employeeId);

    List<Attendance> findByWorkDate(LocalDate workDate);

    Optional<Attendance> findByEmployeeIdAndWorkDate(
            Long employeeId,
            LocalDate workDate
    );

    List<Attendance> findByStatus(String status);

    Attendance update(Attendance attendance);

    void deleteById(Long id);

    void delete(Attendance attendance);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByEmployeeIdAndWorkDate(
            Long employeeId,
            LocalDate workDate
    );

    long count();
}
