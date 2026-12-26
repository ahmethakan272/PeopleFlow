 package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.dto.response.AttendanceResponseDto;
import org.example.peopleflow.entity.Attendance;
import org.example.peopleflow.entity.Employee;

public class AttendanceMapper {

    // Create Request DTO -> Attendance Entity
    public static Attendance toEntity(
            AttendanceCreateRequestDto dto,
            Employee employee) {

        Attendance attendance = new Attendance();

        attendance.setWorkDate(dto.getWorkDate());
        attendance.setCheckIn(dto.getCheckIn());
        attendance.setCheckOut(dto.getCheckOut());
        attendance.setBreakDurationMinutes(dto.getBreakDurationMinutes());
        attendance.setOvertimeMinutes(dto.getOvertimeMinutes());
        attendance.setTotalWorkMinutes(dto.getTotalWorkMinutes());
        attendance.setStatus(dto.getStatus());
        attendance.setDescription(dto.getDescription());
        attendance.setEmployee(employee);

        return attendance;
    }

    // Update Request DTO -> Existing Attendance Entity
    public static void updateEntity(
            AttendanceUpdateRequestDto dto,
            Attendance attendance,
            Employee employee) {

        attendance.setWorkDate(dto.getWorkDate());
        attendance.setCheckIn(dto.getCheckIn());
        attendance.setCheckOut(dto.getCheckOut());
        attendance.setBreakDurationMinutes(dto.getBreakDurationMinutes());
        attendance.setOvertimeMinutes(dto.getOvertimeMinutes());
        attendance.setTotalWorkMinutes(dto.getTotalWorkMinutes());
        attendance.setStatus(dto.getStatus());
        attendance.setDescription(dto.getDescription());
        attendance.setEmployee(employee);
    }

    // Attendance Entity -> Response DTO
    public static AttendanceResponseDto toResponseDto(
            Attendance attendance) {

        AttendanceResponseDto dto = new AttendanceResponseDto();

        dto.setId(attendance.getId());
        dto.setWorkDate(attendance.getWorkDate());
        dto.setCheckIn(attendance.getCheckIn());
        dto.setCheckOut(attendance.getCheckOut());
        dto.setBreakDurationMinutes(attendance.getBreakDurationMinutes());
        dto.setOvertimeMinutes(attendance.getOvertimeMinutes());
        dto.setTotalWorkMinutes(attendance.getTotalWorkMinutes());
        dto.setStatus(attendance.getStatus());
        dto.setDescription(attendance.getDescription());

        if (attendance.getEmployee() != null) {
            dto.setEmployeeId(attendance.getEmployee().getId());
            dto.setEmployeeName(
                    attendance.getEmployee().getFirstName()
                            + " "
                            + attendance.getEmployee().getLastName()
            );
        }

        dto.setCreatedAt(attendance.getCreatedAt());
        dto.setUpdatedAt(attendance.getUpdatedAt());

        return dto;
    }
}
