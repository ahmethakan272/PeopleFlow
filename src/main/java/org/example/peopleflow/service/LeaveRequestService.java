package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestRejectionRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.LeaveRequestMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.LeaveRequestRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;

    public LeaveRequestService(
            LeaveRequestRepository leaveRequestRepository,
            EmployeeRepository employeeRepository) {

        this.leaveRequestRepository = leaveRequestRepository;
        this.employeeRepository = employeeRepository;
    }

    // CREATE
    public LeaveRequestResponseDto createLeaveRequest(
            LeaveRequestCreateRequestDto dto) {

        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        if (dto.getStartDate().isAfter(dto.getEndDate())) {
            throw new BusinessRuleException(
                    "Leave start date cannot be after end date");
        }

        LeaveRequest leaveRequest =
                LeaveRequestMapper.toEntity(dto, employee);

        LeaveRequest savedLeaveRequest =
                leaveRequestRepository.save(leaveRequest);

        return LeaveRequestMapper.toResponseDto(savedLeaveRequest);
    }

    // FIND ALL
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getAllLeaveRequests() {

        return leaveRequestRepository.findAll()
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY ID
    @Transactional(readOnly = true)
    public LeaveRequestResponseDto getLeaveRequestById(Long id) {

        LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        return LeaveRequestMapper.toResponseDto(leaveRequest);
    }

    // FIND BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByEmployeeId(
            Long employeeId) {

        return leaveRequestRepository.findByEmployeeId(employeeId)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY EMPLOYEE NUMBER
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByEmployeeNumber(
            String employeeNumber) {

        return leaveRequestRepository.findByEmployeeNumber(employeeNumber)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY STATUS
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByStatus(
            LeaveStatus status) {

        return leaveRequestRepository.findByStatus(status)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY LEAVE TYPE
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByLeaveType(
            LeaveType leaveType) {

        return leaveRequestRepository.findByLeaveType(leaveType)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY EMPLOYEE ID AND STATUS
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByEmployeeIdAndStatus(
            Long employeeId,
            LeaveStatus status) {

        return leaveRequestRepository
                .findByEmployeeIdAndStatus(employeeId, status)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND BY DATE RANGE
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getLeaveRequestsByDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate.isAfter(endDate)) {
            throw new BusinessRuleException(
                    "Start date cannot be after end date");
        }

        return leaveRequestRepository.findByDateRange(startDate, endDate)
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND PENDING REQUESTS
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getPendingLeaveRequests() {

        return leaveRequestRepository.findPendingRequests()
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // UPDATE
    public LeaveRequestResponseDto updateLeaveRequest(
            Long id,
            LeaveRequestUpdateRequestDto dto) {

        LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        if (leaveRequest.getStatus() != LeaveStatus.PENDING) {
            throw new BusinessRuleException(
                    "Only pending leave requests can be updated");
        }

        if (dto.getStartDate().isAfter(dto.getEndDate())) {
            throw new BusinessRuleException(
                    "Leave start date cannot be after end date");
        }

        LeaveRequestMapper.updateEntity(dto, leaveRequest);

        LeaveRequest updatedLeaveRequest =
                leaveRequestRepository.update(leaveRequest);

        return LeaveRequestMapper.toResponseDto(updatedLeaveRequest);
    }

    // DELETE BY ID
    public void deleteLeaveRequestById(Long id) {

        if (!leaveRequestRepository.existsById(id)) {
            throw new ResourceNotFoundException("Leave request not found");
        }

        leaveRequestRepository.deleteById(id);
    }

    // DELETE
    public void deleteLeaveRequest(LeaveRequest leaveRequest) {

        leaveRequestRepository.delete(leaveRequest);
    }

    // DELETE ALL
    public void deleteAllLeaveRequests() {

        leaveRequestRepository.deleteAll();
    }


    // Approve
    public LeaveRequestResponseDto approveLeaveRequest(Long id) {

        LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        if (leaveRequest.getStatus() != LeaveStatus.PENDING) {
            throw new BusinessRuleException(
                    "Only pending leave requests can be approved");
        }

        leaveRequest.setStatus(LeaveStatus.APPROVED);
        leaveRequest.setReviewedAt(LocalDateTime.now());
        leaveRequest.setRejectionReason(null);

        LeaveRequest updatedRequest =
                leaveRequestRepository.update(leaveRequest);

        return LeaveRequestMapper.toResponseDto(updatedRequest);
    }

    // Reject
    public LeaveRequestResponseDto rejectLeaveRequest(
            Long id,
            LeaveRequestRejectionRequestDto dto
    ) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        if (leaveRequest.getStatus() != LeaveStatus.PENDING) {
            throw new BusinessRuleException(
                    "Only pending leave requests can be rejected");
        }

        leaveRequest.setStatus(LeaveStatus.REJECTED);
        leaveRequest.setRejectionReason(dto.getRejectionReason());
        leaveRequest.setReviewedAt(LocalDateTime.now());

        LeaveRequest updatedRequest =
                leaveRequestRepository.update(leaveRequest);

        return LeaveRequestMapper.toResponseDto(updatedRequest);
    }


    // EXISTS BY ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {

        return leaveRequestRepository.existsById(id);
    }

    // EXISTS BY EMPLOYEE ID
    @Transactional(readOnly = true)
    public boolean existsByEmployeeId(Long employeeId) {

        return leaveRequestRepository.existsByEmployeeId(employeeId);
    }

    // COUNT
    @Transactional(readOnly = true)
    public long countLeaveRequests() {

        return leaveRequestRepository.count();
    }

    // COUNT BY STATUS
    @Transactional(readOnly = true)
    public long countByStatus(LeaveStatus status) {

        return leaveRequestRepository.countByStatus(status);
    }
}
