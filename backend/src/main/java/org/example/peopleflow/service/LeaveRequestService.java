
package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestRejectionRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.exception.BusinessRuleException;
import org.example.peopleflow.exception.ResourceNotFoundException;
import org.example.peopleflow.mapper.LeaveRequestMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.LeaveRequestRepository;
import org.example.peopleflow.repository.UserRepository;
import org.springframework.security.core.Authentication;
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
    private final UserRepository userRepository;

    public LeaveRequestService(
            LeaveRequestRepository leaveRequestRepository,
            EmployeeRepository employeeRepository,
            UserRepository userRepository) {

        this.leaveRequestRepository = leaveRequestRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }

    // Employee Kendi Bilgisi için
    private Employee getAuthenticatedEmployee(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return employeeRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee profile not found"));
    }

    // CREATE
    public LeaveRequestResponseDto createLeaveRequest(
            LeaveRequestCreateRequestDto dto,
            Authentication authentication) {

        boolean isPrivileged = authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN")
                                || authority.getAuthority().equals("ROLE_HR"));

        Employee employee;

        if (isPrivileged) {
            employee = employeeRepository.findById(dto.getEmployeeId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Employee not found"));
        } else {
            employee = getAuthenticatedEmployee(authentication.getName());
        }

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

    // FIND DEPARTMENT LEAVE REQUESTS Manager için izinlere erişme
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getDepartmentLeaveRequests(
            Authentication authentication) {

        Employee manager = getAuthenticatedEmployee(authentication.getName());
        Long departmentId = manager.getDepartment().getId();

        return leaveRequestRepository.findAll()
                .stream()
                .filter(request -> request.getEmployee()
                        .getDepartment().getId().equals(departmentId))
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND MY LEAVE REQUESTS
    @Transactional(readOnly = true)
    public List<LeaveRequestResponseDto> getMyLeaveRequests(String username) {

        Employee employee = getAuthenticatedEmployee(username);

        return leaveRequestRepository.findByEmployeeId(employee.getId())
                .stream()
                .map(LeaveRequestMapper::toResponseDto)
                .toList();
    }

    // FIND MY LEAVE REQUEST BY ID
    @Transactional(readOnly = true)
    public LeaveRequestResponseDto getMyLeaveRequestById(
            String username,
            Long leaveRequestId) {

        Employee employee = getAuthenticatedEmployee(username);

        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveRequestId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        if (!leaveRequest.getEmployee().getId().equals(employee.getId())) {
            throw new ResourceNotFoundException("Leave request not found");
        }

        return LeaveRequestMapper.toResponseDto(leaveRequest);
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
            LeaveRequestUpdateRequestDto dto,
            Authentication authentication) {

        LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Leave request not found"));

        boolean isPrivileged = authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN")
                                || authority.getAuthority().equals("ROLE_HR"));

        if (!isPrivileged) {
            Employee employee = getAuthenticatedEmployee(authentication.getName());

            if (!leaveRequest.getEmployee().getId().equals(employee.getId())) {
                throw new org.example.peopleflow.exception.ForbiddenException(
                        "You cannot update another employee's leave request");
            }
        }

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

    // APPROVE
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

    // REJECT
    public LeaveRequestResponseDto rejectLeaveRequest(
            Long id,
            LeaveRequestRejectionRequestDto dto) {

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
