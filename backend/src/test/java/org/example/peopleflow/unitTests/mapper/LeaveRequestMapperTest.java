
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.LeaveRequestCreateRequestDto;
import org.example.peopleflow.dto.request.LeaveRequestUpdateRequestDto;
import org.example.peopleflow.dto.response.LeaveRequestResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.LeaveRequest;
import org.example.peopleflow.enums.LeaveStatus;
import org.example.peopleflow.enums.LeaveType;
import org.example.peopleflow.mapper.LeaveRequestMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class LeaveRequestMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        LeaveRequestCreateRequestDto dto = new LeaveRequestCreateRequestDto();

        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.of(2026, 5, 1));
        dto.setEndDate(LocalDate.of(2026, 5, 5));
        dto.setReason("Annual leave");

        Employee employee = new Employee();
        employee.setId(1L);

        LeaveRequest leaveRequest = LeaveRequestMapper.toEntity(dto, employee);

        assertEquals(dto.getLeaveType(), leaveRequest.getLeaveType());
        assertEquals(dto.getStartDate(), leaveRequest.getStartDate());
        assertEquals(dto.getEndDate(), leaveRequest.getEndDate());
        assertEquals(dto.getReason(), leaveRequest.getReason());
        assertSame(employee, leaveRequest.getEmployee());

        assertEquals(LeaveStatus.PENDING, leaveRequest.getStatus());
    }

    @Test
    void shouldUpdateExistingEntity() {
        LeaveRequestUpdateRequestDto dto = new LeaveRequestUpdateRequestDto();

        dto.setLeaveType(LeaveType.values()[0]);
        dto.setStartDate(LocalDate.of(2026, 6, 1));
        dto.setEndDate(LocalDate.of(2026, 6, 3));
        dto.setReason("Updated leave reason");

        LeaveRequest leaveRequest = new LeaveRequest();

        Employee employee = new Employee();
        employee.setId(2L);
        leaveRequest.setEmployee(employee);

        LeaveRequestMapper.updateEntity(dto, leaveRequest);

        assertEquals(dto.getLeaveType(), leaveRequest.getLeaveType());
        assertEquals(dto.getStartDate(), leaveRequest.getStartDate());
        assertEquals(dto.getEndDate(), leaveRequest.getEndDate());
        assertEquals(dto.getReason(), leaveRequest.getReason());

        assertSame(employee, leaveRequest.getEmployee());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        LeaveRequest leaveRequest = new LeaveRequest();

        leaveRequest.setId(10L);
        leaveRequest.setLeaveType(LeaveType.values()[0]);
        leaveRequest.setStartDate(LocalDate.of(2026, 5, 1));
        leaveRequest.setEndDate(LocalDate.of(2026, 5, 5));
        leaveRequest.setReason("Annual leave");
        leaveRequest.setStatus(LeaveStatus.PENDING);
        leaveRequest.setRejectionReason(null);

        LocalDateTime reviewedAt = LocalDateTime.of(2026, 5, 1, 10, 0);
        leaveRequest.setReviewedAt(reviewedAt);

        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");
        employee.setEmployeeNumber("EMP001");

        leaveRequest.setEmployee(employee);

        LeaveRequestResponseDto dto =
                LeaveRequestMapper.toResponseDto(leaveRequest);

        assertEquals(10L, dto.getId());
        assertEquals(leaveRequest.getLeaveType(), dto.getLeaveType());
        assertEquals(leaveRequest.getStartDate(), dto.getStartDate());
        assertEquals(leaveRequest.getEndDate(), dto.getEndDate());
        assertEquals("Annual leave", dto.getReason());
        assertEquals(LeaveStatus.PENDING, dto.getStatus());
        assertNull(dto.getRejectionReason());
        assertEquals(reviewedAt, dto.getReviewedAt());

        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ali Yılmaz", dto.getEmployeeName());
        assertEquals("EMP001", dto.getEmployeeNumber());

        assertEquals(leaveRequest.getCreatedAt(), dto.getCreatedAt());
        assertEquals(leaveRequest.getUpdatedAt(), dto.getUpdatedAt());
    }

    @Test
    void shouldMapEntityWhenEmployeeIsNull() {
        LeaveRequest leaveRequest = new LeaveRequest();

        leaveRequest.setId(10L);
        leaveRequest.setLeaveType(LeaveType.values()[0]);
        leaveRequest.setStartDate(LocalDate.of(2026, 5, 1));
        leaveRequest.setEndDate(LocalDate.of(2026, 5, 5));
        leaveRequest.setReason("Annual leave");
        leaveRequest.setEmployee(null);

        LeaveRequestResponseDto dto =
                LeaveRequestMapper.toResponseDto(leaveRequest);

        assertEquals(10L, dto.getId());

        assertNull(dto.getEmployeeId());
        assertNull(dto.getEmployeeName());
        assertNull(dto.getEmployeeNumber());
    }
}
