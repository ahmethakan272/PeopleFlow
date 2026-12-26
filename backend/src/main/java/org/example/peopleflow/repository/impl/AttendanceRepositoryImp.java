package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Attendance;
import org.example.peopleflow.repository.AttendanceRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class AttendanceRepositoryImp implements AttendanceRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Attendance save(Attendance attendance) {
        entityManager.persist(attendance);
        return attendance;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Attendance> findAll() {
        return entityManager
                .createQuery("SELECT a FROM Attendance a", Attendance.class)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Attendance> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Attendance.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<Attendance> findByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Attendance a WHERE a.employee.id = :employeeId",
                        Attendance.class
                )
                .setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Attendance> findByWorkDate(LocalDate workDate) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Attendance a WHERE a.workDate = :workDate",
                        Attendance.class
                )
                .setParameter("workDate", workDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Attendance> findByEmployeeIdAndWorkDate(
            Long employeeId,
            LocalDate workDate) {

        List<Attendance> results = entityManager
                .createQuery(
                        "SELECT a FROM Attendance a WHERE a.employee.id = :employeeId AND a.workDate = :workDate",
                        Attendance.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("workDate", workDate)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Attendance> findByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Attendance a WHERE a.status = :status",
                        Attendance.class
                )
                .setParameter("status", org.example.peopleflow.enums.AttendanceStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public Attendance update(Attendance attendance) {
        return entityManager.merge(attendance);
    }

    @Override
    public void deleteById(Long id) {
        Attendance attendance = entityManager.find(Attendance.class, id);

        if (attendance != null) {
            entityManager.remove(attendance);
        }
    }

    @Override
    public void delete(Attendance attendance) {
        Attendance managedAttendance = entityManager.contains(attendance)
                ? attendance
                : entityManager.merge(attendance);

        entityManager.remove(managedAttendance);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery("DELETE FROM Attendance a")
                .executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(Attendance.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmployeeIdAndWorkDate(
            Long employeeId,
            LocalDate workDate) {

        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(a) FROM Attendance a WHERE a.employee.id = :employeeId AND a.workDate = :workDate",
                        Long.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("workDate", workDate)
                .getSingleResult();

        return count > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(a) FROM Attendance a", Long.class)
                .getSingleResult();
    }
}
