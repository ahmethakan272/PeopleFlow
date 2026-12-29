
package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.repository.LeaveRequestRepository;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class LeaveRequestRepositoryImp implements LeaveRequestRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public LeaveRequest save(LeaveRequest leaveRequest) {
        entityManager.persist(leaveRequest);
        return leaveRequest;
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findAll() {
        return entityManager.createQuery(
                "SELECT l FROM LeaveRequest l",
                LeaveRequest.class
        ).getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<LeaveRequest> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(LeaveRequest.class, id)
        );
    }

    // Manager: yalnızca kendi departmanının izin talepleri
    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByDepartmentId(Long departmentId) {
        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l " +
                                "WHERE l.employee.department.id = :departmentId",
                        LeaveRequest.class
                ).setParameter("departmentId", departmentId)
                .getResultList();
    }

    // Manager: yalnızca kendi departmanındaki belirli izin talebi
    @Override
    @Transactional(readOnly = true)
    public Optional<LeaveRequest> findByIdAndDepartmentId(
            Long id, Long departmentId) {

        List<LeaveRequest> results = entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l " +
                                "WHERE l.id = :id " +
                                "AND l.employee.department.id = :departmentId",
                        LeaveRequest.class
                )
                .setParameter("id", id)
                .setParameter("departmentId", departmentId)
                .setMaxResults(1)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByEmployeeId(Long employeeId) {
        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l WHERE l.employee.id = :employeeId",
                        LeaveRequest.class
                ).setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByEmployeeNumber(String employeeNumber) {
        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l " +
                                "WHERE l.employee.employeeNumber = :employeeNumber",
                        LeaveRequest.class
                ).setParameter("employeeNumber", employeeNumber)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByStatus(LeaveStatus status) {
        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l WHERE l.status = :status",
                        LeaveRequest.class
                ).setParameter("status", status)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByLeaveType(LeaveType leaveType) {
        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l WHERE l.leaveType = :leaveType",
                        LeaveRequest.class
                ).setParameter("leaveType", leaveType)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByEmployeeIdAndStatus(
            Long employeeId, LeaveStatus status) {

        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l " +
                                "WHERE l.employee.id = :employeeId " +
                                "AND l.status = :status",
                        LeaveRequest.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("status", status)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findByDateRange(
            LocalDate startDate, LocalDate endDate) {

        return entityManager.createQuery(
                        "SELECT l FROM LeaveRequest l " +
                                "WHERE l.startDate <= :endDate " +
                                "AND l.endDate >= :startDate",
                        LeaveRequest.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveRequest> findPendingRequests() {
        return findByStatus(LeaveStatus.PENDING);
    }

    @Override
    public LeaveRequest update(LeaveRequest leaveRequest) {
        return entityManager.merge(leaveRequest);
    }

    @Override
    public void deleteById(Long id) {
        LeaveRequest leaveRequest =
                entityManager.find(LeaveRequest.class, id);

        if (leaveRequest != null) {
            entityManager.remove(leaveRequest);
        }
    }

    @Override
    public void delete(LeaveRequest leaveRequest) {
        LeaveRequest managedLeaveRequest =
                entityManager.contains(leaveRequest)
                        ? leaveRequest
                        : entityManager.merge(leaveRequest);

        entityManager.remove(managedLeaveRequest);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery(
                "DELETE FROM LeaveRequest"
        ).executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(LeaveRequest.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {
        Long result = entityManager.createQuery(
                        "SELECT COUNT(l) FROM LeaveRequest l " +
                                "WHERE l.employee.id = :employeeId",
                        Long.class
                ).setParameter("employeeId", employeeId)
                .getSingleResult();

        return result > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager.createQuery(
                "SELECT COUNT(l) FROM LeaveRequest l",
                Long.class
        ).getSingleResult();
    }

    @Override
    @Transactional(readOnly = true)
    public long countByStatus(LeaveStatus status) {
        return entityManager.createQuery(
                        "SELECT COUNT(l) FROM LeaveRequest l WHERE l.status = :status",
                        Long.class
                ).setParameter("status", status)
                .getSingleResult();
    }
}
