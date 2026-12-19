package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;

public class LeaveRequestMapper {

    private LeaveRequestMapper() {
    }

    public static LeaveRequest toEntity(
            LeaveRequestCreateRequestDto dto,
            Employee employee) {

        LeaveRequest leaveRequest = new LeaveRequest();

        leaveRequest.setLeaveType(dto.getLeaveType());
        leaveRequest.setStartDate(dto.getStartDate());
        leaveRequest.setEndDate(dto.getEndDate());
        leaveRequest.setReason(dto.getReason());
        leaveRequest.setEmployee(employee);

        // Status Entity içerisinde varsayılan olarak PENDING.

        return leaveRequest;
    }

    public static void updateEntity(
            LeaveRequestUpdateRequestDto dto,
            LeaveRequest leaveRequest) {

        leaveRequest.setLeaveType(dto.getLeaveType());
        leaveRequest.setStartDate(dto.getStartDate());
        leaveRequest.setEndDate(dto.getEndDate());
        leaveRequest.setReason(dto.getReason());
    }

    public static LeaveRequestResponseDto toResponseDto(
            LeaveRequest leaveRequest) {

        LeaveRequestResponseDto dto = new LeaveRequestResponseDto();

        dto.setId(leaveRequest.getId());
        dto.setLeaveType(leaveRequest.getLeaveType());
        dto.setStartDate(leaveRequest.getStartDate());
        dto.setEndDate(leaveRequest.getEndDate());
        dto.setReason(leaveRequest.getReason());
        dto.setStatus(leaveRequest.getStatus());
        dto.setRejectionReason(leaveRequest.getRejectionReason());
        dto.setReviewedAt(leaveRequest.getReviewedAt());
        dto.setCreatedAt(leaveRequest.getCreatedAt());
        dto.setUpdatedAt(leaveRequest.getUpdatedAt());

        Employee employee = leaveRequest.getEmployee();

        if (employee != null) {
            dto.setEmployeeId(employee.getId());
            dto.setEmployeeName(
                    employee.getFirstName() + " " + employee.getLastName()
            );
            dto.setEmployeeNumber(employee.getEmployeeNumber());
        }

        return dto;
    }
}
