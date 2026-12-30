package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.dto.response.AttendanceResponseDto;
import org.example.peopleflow.entity.Attendance;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AttendanceStatus;
import org.example.peopleflow.mapper.AttendanceMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class AttendanceMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        AttendanceCreateRequestDto dto = new AttendanceCreateRequestDto();

        dto.setWorkDate(LocalDate.of(2026, 1, 1));
        dto.setCheckIn(LocalDateTime.of(2026, 1, 1, 9, 0));
        dto.setCheckOut(LocalDateTime.of(2026, 1, 1, 18, 0));
        dto.setBreakDurationMinutes(60);
        dto.setOvertimeMinutes(30);
        dto.setTotalWorkMinutes(510);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setDescription("Test attendance");

        Employee employee = new Employee();
        employee.setId(1L);

        Attendance attendance = AttendanceMapper.toEntity(dto, employee);

        assertEquals(dto.getWorkDate(), attendance.getWorkDate());
        assertEquals(dto.getCheckIn(), attendance.getCheckIn());
        assertEquals(dto.getCheckOut(), attendance.getCheckOut());
        assertEquals(60, attendance.getBreakDurationMinutes());
        assertEquals(30, attendance.getOvertimeMinutes());
        assertEquals(510, attendance.getTotalWorkMinutes());
        assertEquals(AttendanceStatus.PRESENT, attendance.getStatus());
        assertEquals("Test attendance", attendance.getDescription());
        assertSame(employee, attendance.getEmployee());
    }

    @Test
    void shouldUpdateExistingEntity() {
        AttendanceUpdateRequestDto dto = new AttendanceUpdateRequestDto();

        dto.setWorkDate(LocalDate.of(2026, 2, 1));
        dto.setCheckIn(LocalDateTime.of(2026, 2, 1, 8, 30));
        dto.setCheckOut(LocalDateTime.of(2026, 2, 1, 17, 30));
        dto.setBreakDurationMinutes(45);
        dto.setOvertimeMinutes(15);
        dto.setTotalWorkMinutes(495);
        dto.setStatus(AttendanceStatus.PRESENT);
        dto.setDescription("Updated attendance");

        Attendance attendance = new Attendance();
        attendance.setWorkDate(LocalDate.of(2026, 1, 1));

        Employee employee = new Employee();
        employee.setId(1L);

        AttendanceMapper.updateEntity(dto, attendance, employee);

        assertEquals(dto.getWorkDate(), attendance.getWorkDate());
        assertEquals(dto.getCheckIn(), attendance.getCheckIn());
        assertEquals(dto.getCheckOut(), attendance.getCheckOut());
        assertEquals(45, attendance.getBreakDurationMinutes());
        assertEquals(15, attendance.getOvertimeMinutes());
        assertEquals(495, attendance.getTotalWorkMinutes());
        assertEquals(AttendanceStatus.PRESENT, attendance.getStatus());
        assertEquals("Updated attendance", attendance.getDescription());
        assertSame(employee, attendance.getEmployee());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Attendance attendance = new Attendance();

        attendance.setId(10L);
        attendance.setWorkDate(LocalDate.of(2026, 1, 1));
        attendance.setCheckIn(LocalDateTime.of(2026, 1, 1, 9, 0));
        attendance.setCheckOut(LocalDateTime.of(2026, 1, 1, 18, 0));
        attendance.setBreakDurationMinutes(60);
        attendance.setOvertimeMinutes(30);
        attendance.setTotalWorkMinutes(510);
        attendance.setStatus(AttendanceStatus.PRESENT);
        attendance.setDescription("Test attendance");

        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");

        attendance.setEmployee(employee);

        AttendanceResponseDto dto = AttendanceMapper.toResponseDto(attendance);

        assertEquals(10L, dto.getId());
        assertEquals(attendance.getWorkDate(), dto.getWorkDate());
        assertEquals(attendance.getCheckIn(), dto.getCheckIn());
        assertEquals(attendance.getCheckOut(), dto.getCheckOut());
        assertEquals(60, dto.getBreakDurationMinutes());
        assertEquals(30, dto.getOvertimeMinutes());
        assertEquals(510, dto.getTotalWorkMinutes());
        assertEquals(AttendanceStatus.PRESENT, dto.getStatus());
        assertEquals("Test attendance", dto.getDescription());

        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ali Yılmaz", dto.getEmployeeName());
    }

    @Test
    void shouldMapEntityWhenEmployeeIsNull() {
        Attendance attendance = new Attendance();

        attendance.setWorkDate(LocalDate.of(2026, 1, 1));
        attendance.setStatus(AttendanceStatus.PRESENT);
        attendance.setEmployee(null);

        AttendanceResponseDto dto = AttendanceMapper.toResponseDto(attendance);

        assertEquals(attendance.getWorkDate(), dto.getWorkDate());
        assertNull(dto.getEmployeeId());
        assertNull(dto.getEmployeeName());
    }
}
