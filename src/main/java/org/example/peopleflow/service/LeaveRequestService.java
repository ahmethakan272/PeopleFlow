package org.example.peopleflow.service;

import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.repository.LeaveRequestRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;

    public LeaveRequestService(LeaveRequestRepository leaveRequestRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
    }

    // Create

    public LeaveRequest createLeaveRequest(LeaveRequest leaveRequest) {
        return leaveRequestRepository.save(leaveRequest);
    }

    // Read

    @Transactional(readOnly = true)
    public List<LeaveRequest> getAllLeaveRequests() {
        return leaveRequestRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<LeaveRequest> getLeaveRequestById(Long id) {
        return leaveRequestRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByEmployeeId(Long employeeId) {
        return leaveRequestRepository.findByEmployeeId(employeeId);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByEmployeeNumber(String employeeNumber) {
        return leaveRequestRepository.findByEmployeeNumber(employeeNumber);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByStatus(LeaveStatus status) {
        return leaveRequestRepository.findByStatus(status);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByType(LeaveType leaveType) {
        return leaveRequestRepository.findByLeaveType(leaveType);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByEmployeeIdAndStatus(
            Long employeeId, LeaveStatus status) {
        return leaveRequestRepository.findByEmployeeIdAndStatus(employeeId, status);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getLeaveRequestsByDateRange(
            LocalDate startDate, LocalDate endDate) {
        return leaveRequestRepository.findByDateRange(startDate, endDate);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequest> getPendingLeaveRequests() {
        return leaveRequestRepository.findPendingRequests();
    }

    // Update

    public LeaveRequest updateLeaveRequest(LeaveRequest leaveRequest) {
        return leaveRequestRepository.update(leaveRequest);
    }

    // Delete

    public void deleteLeaveRequestById(Long id) {
        leaveRequestRepository.deleteById(id);
    }

    public void deleteLeaveRequest(LeaveRequest leaveRequest) {
        leaveRequestRepository.delete(leaveRequest);
    }

    public void deleteAllLeaveRequests() {
        leaveRequestRepository.deleteAll();
    }

    // Exists

    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return leaveRequestRepository.existsById(id);
    }

    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {
        return leaveRequestRepository.existsByEmployeeId(employeeId);
    }

    // Count

    @Transactional(readOnly = true)
    public long getLeaveRequestCount() {
        return leaveRequestRepository.count();
    }

    @Transactional(readOnly = true)
    public long getLeaveRequestCountByStatus(LeaveStatus status) {
        return leaveRequestRepository.countByStatus(status);
    }
}
