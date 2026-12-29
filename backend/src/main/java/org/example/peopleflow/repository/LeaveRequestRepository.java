
package org.example.peopleflow.repository;

import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface LeaveRequestRepository {

    LeaveRequest save(LeaveRequest leaveRequest);

    List<LeaveRequest> findAll();

    Optional<LeaveRequest> findById(Long id);

    // Department-scoped queries for Manager
    List<LeaveRequest> findByDepartmentId(Long departmentId);

    Optional<LeaveRequest> findByIdAndDepartmentId(
            Long id, Long departmentId);

    List<LeaveRequest> findByEmployeeId(Long employeeId);

    List<LeaveRequest> findByEmployeeNumber(String employeeNumber);

    List<LeaveRequest> findByStatus(LeaveStatus status);

    List<LeaveRequest> findByLeaveType(LeaveType leaveType);

    List<LeaveRequest> findByEmployeeIdAndStatus(
            Long employeeId, LeaveStatus status);

    List<LeaveRequest> findByDateRange(
            LocalDate startDate, LocalDate endDate);

    List<LeaveRequest> findPendingRequests();

    LeaveRequest update(LeaveRequest leaveRequest);

    void deleteById(Long id);

    void delete(LeaveRequest leaveRequest);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByEmployeeId(Long employeeId);

    long count();

    long countByStatus(LeaveStatus status);
}
