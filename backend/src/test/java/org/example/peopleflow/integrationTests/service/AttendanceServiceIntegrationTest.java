
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.dto.response.AttendanceResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AttendanceStatus;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.AttendanceRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.impl.AttendanceRepositoryImp;
import org.example.peopleflow.repository.impl.EmployeeRepositoryImp;
import org.example.peopleflow.service.AttendanceService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        AttendanceService.class,
        AttendanceRepositoryImp.class,
        EmployeeRepositoryImp.class
})
class AttendanceServiceIntegrationTest {

    @Autowired
    private AttendanceService attendanceService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    // Helper: Create Employee
    private Employee createEmployee() {
        Employee employee = new Employee();
        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }

    // Helper: Create Attendance DTO
    private AttendanceCreateRequestDto createAttendanceDto(Long employeeId) {
        return new AttendanceCreateRequestDto(
                LocalDate.of(2025, 6, 15),
                LocalDateTime.of(2025, 6, 15, 9, 0),
                LocalDateTime.of(2025, 6, 15, 18, 0),
                60,
                30,
                480,
                AttendanceStatus.PRESENT,
                "Test attendance",
                employeeId
        );
    }

    // Helper: Create Attendance
    private AttendanceResponseDto createAttendance(Long employeeId) {
        return attendanceService.createAttendance(
                createAttendanceDto(employeeId)
        );
    }

    @Test
    void createAttendance_shouldCreateAttendance() {
        Employee employee = createEmployee();

        AttendanceResponseDto response =
                attendanceService.createAttendance(
                        createAttendanceDto(employee.getId())
                );

        assertNotNull(response.getId());
        assertEquals(LocalDate.of(2025, 6, 15), response.getWorkDate());
        assertEquals(AttendanceStatus.PRESENT, response.getStatus());
        assertEquals(employee.getId(), response.getEmployeeId());
        assertEquals("Ahmet Yılmaz", response.getEmployeeName());
        assertEquals(480, response.getTotalWorkMinutes());
    }

    @Test
    void createAttendance_shouldThrowExceptionWhenEmployeeNotFound() {
        AttendanceCreateRequestDto dto = createAttendanceDto(999999L);

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.createAttendance(dto)
        );

        assertEquals(
                "Employee not found with ID: 999999",
                exception.getMessage()
        );
    }

    @Test
    void createAttendance_shouldThrowExceptionWhenDuplicateExists() {
        Employee employee = createEmployee();

        attendanceService.createAttendance(
                createAttendanceDto(employee.getId())
        );

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.createAttendance(
                        createAttendanceDto(employee.getId())
                )
        );

        assertEquals(
                "Attendance already exists for this employee and date.",
                exception.getMessage()
        );
    }

    @Test
    void getAllAttendances_shouldReturnAllAttendances() {
        Employee employee1 = createEmployee();
        Employee employee2 = createEmployee();

        createAttendance(employee1.getId());
        createAttendance(employee2.getId());

        List<AttendanceResponseDto> result =
                attendanceService.getAllAttendances();

        assertEquals(2, result.size());
    }

    @Test
    void getAttendanceById_shouldReturnAttendance() {
        Employee employee = createEmployee();
        AttendanceResponseDto created = createAttendance(employee.getId());

        AttendanceResponseDto response =
                attendanceService.getAttendanceById(created.getId());

        assertEquals(created.getId(), response.getId());
        assertEquals(created.getWorkDate(), response.getWorkDate());
        assertEquals(employee.getId(), response.getEmployeeId());
    }

    @Test
    void getAttendanceById_shouldThrowExceptionWhenNotFound() {
        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.getAttendanceById(999999L)
        );

        assertEquals(
                "Attendance not found with ID: 999999",
                exception.getMessage()
        );
    }

    @Test
    void getAttendancesByEmployeeId_shouldReturnEmployeeAttendances() {
        Employee employee = createEmployee();

        createAttendance(employee.getId());

        List<AttendanceResponseDto> result =
                attendanceService.getAttendancesByEmployeeId(
                        employee.getId()
                );

        assertEquals(1, result.size());
        assertEquals(employee.getId(), result.get(0).getEmployeeId());
    }

    @Test
    void getAttendancesByWorkDate_shouldReturnAttendances() {
        Employee employee = createEmployee();

        createAttendance(employee.getId());

        List<AttendanceResponseDto> result =
                attendanceService.getAttendancesByWorkDate(
                        LocalDate.of(2025, 6, 15)
                );

        assertEquals(1, result.size());
        assertEquals(
                LocalDate.of(2025, 6, 15),
                result.get(0).getWorkDate()
        );
    }

    @Test
    void getAttendanceByEmployeeIdAndWorkDate_shouldReturnAttendance() {
        Employee employee = createEmployee();

        AttendanceResponseDto created =
                createAttendance(employee.getId());

        AttendanceResponseDto response =
                attendanceService.getAttendanceByEmployeeIdAndWorkDate(
                        employee.getId(),
                        LocalDate.of(2025, 6, 15)
                );

        assertEquals(created.getId(), response.getId());
        assertEquals(employee.getId(), response.getEmployeeId());
    }

    @Test
    void getAttendanceByEmployeeIdAndWorkDate_shouldThrowExceptionWhenNotFound() {
        Employee employee = createEmployee();

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.getAttendanceByEmployeeIdAndWorkDate(
                        employee.getId(),
                        LocalDate.of(2025, 6, 15)
                )
        );

        assertEquals(
                "Attendance record not found.",
                exception.getMessage()
        );
    }

    @Test
    void getAttendancesByStatus_shouldReturnMatchingAttendances() {
        Employee employee = createEmployee();

        createAttendance(employee.getId());

        List<AttendanceResponseDto> result =
                attendanceService.getAttendancesByStatus("PRESENT");

        assertEquals(1, result.size());
        assertEquals(AttendanceStatus.PRESENT, result.get(0).getStatus());
    }

    @Test
    void updateAttendance_shouldUpdateAttendance() {
        Employee employee = createEmployee();

        AttendanceResponseDto created =
                createAttendance(employee.getId());

        AttendanceUpdateRequestDto dto =
                new AttendanceUpdateRequestDto(
                        LocalDate.of(2025, 6, 15),
                        LocalDateTime.of(2025, 6, 15, 8, 30),
                        LocalDateTime.of(2025, 6, 15, 17, 30),
                        45,
                        60,
                        480,
                        AttendanceStatus.PRESENT,
                        "Updated attendance",
                        employee.getId()
                );

        AttendanceResponseDto response =
                attendanceService.updateAttendance(created.getId(), dto);

        assertEquals(created.getId(), response.getId());
        assertEquals(45, response.getBreakDurationMinutes());
        assertEquals(60, response.getOvertimeMinutes());
        assertEquals("Updated attendance", response.getDescription());
    }

    @Test
    void updateAttendance_shouldThrowExceptionWhenNotFound() {
        Employee employee = createEmployee();

        AttendanceUpdateRequestDto dto =
                new AttendanceUpdateRequestDto(
                        LocalDate.of(2025, 6, 15),
                        null,
                        null,
                        0,
                        0,
                        0,
                        AttendanceStatus.PRESENT,
                        "Test",
                        employee.getId()
                );

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.updateAttendance(999999L, dto)
        );

        assertEquals(
                "Attendance not found with ID: 999999",
                exception.getMessage()
        );
    }

    @Test
    void updateAttendance_shouldThrowExceptionWhenEmployeeNotFound() {
        Employee employee = createEmployee();
        AttendanceResponseDto created =
                createAttendance(employee.getId());

        AttendanceUpdateRequestDto dto =
                new AttendanceUpdateRequestDto(
                        LocalDate.of(2025, 6, 15),
                        null,
                        null,
                        0,
                        0,
                        0,
                        AttendanceStatus.PRESENT,
                        "Test",
                        999999L
                );

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.updateAttendance(created.getId(), dto)
        );

        assertEquals(
                "Employee not found with ID: 999999",
                exception.getMessage()
        );
    }

    @Test
    void updateAttendance_shouldThrowExceptionWhenDuplicateExists() {
        Employee employee = createEmployee();

        AttendanceResponseDto first =
                createAttendance(employee.getId());

        AttendanceCreateRequestDto secondDto =
                new AttendanceCreateRequestDto(
                        LocalDate.of(2025, 6, 16),
                        null,
                        null,
                        0,
                        0,
                        0,
                        AttendanceStatus.PRESENT,
                        "Second attendance",
                        employee.getId()
                );

        attendanceService.createAttendance(secondDto);

        AttendanceUpdateRequestDto updateDto =
                new AttendanceUpdateRequestDto(
                        LocalDate.of(2025, 6, 16),
                        null,
                        null,
                        0,
                        0,
                        0,
                        AttendanceStatus.PRESENT,
                        "Updated attendance",
                        employee.getId()
                );

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.updateAttendance(
                        first.getId(),
                        updateDto
                )
        );

        assertEquals(
                "Attendance already exists for this employee and date.",
                exception.getMessage()
        );
    }

    @Test
    void updateAttendance_shouldAllowSameAttendanceDate() {
        Employee employee = createEmployee();

        AttendanceResponseDto created =
                createAttendance(employee.getId());

        AttendanceUpdateRequestDto dto =
                new AttendanceUpdateRequestDto(
                        LocalDate.of(2025, 6, 15),
                        null,
                        null,
                        30,
                        0,
                        480,
                        AttendanceStatus.PRESENT,
                        "Updated attendance",
                        employee.getId()
                );

        AttendanceResponseDto response =
                attendanceService.updateAttendance(created.getId(), dto);

        assertEquals(created.getId(), response.getId());
        assertEquals(30, response.getBreakDurationMinutes());
    }

    @Test
    void deleteAttendance_shouldDeleteAttendance() {
        Employee employee = createEmployee();

        AttendanceResponseDto created =
                createAttendance(employee.getId());

        attendanceService.deleteAttendance(created.getId());

        assertFalse(attendanceService.existsById(created.getId()));
    }

    @Test
    void deleteAttendance_shouldThrowExceptionWhenNotFound() {
        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> attendanceService.deleteAttendance(999999L)
        );

        assertEquals(
                "Attendance not found with ID: 999999",
                exception.getMessage()
        );
    }

    @Test
    void deleteAllAttendances_shouldDeleteAllAttendances() {
        Employee employee1 = createEmployee();
        Employee employee2 = createEmployee();

        createAttendance(employee1.getId());
        createAttendance(employee2.getId());

        attendanceService.deleteAllAttendances();

        assertEquals(0, attendanceService.countAttendances());
    }

    @Test
    void existsById_shouldReturnTrueWhenAttendanceExists() {
        Employee employee = createEmployee();
        AttendanceResponseDto created =
                createAttendance(employee.getId());

        assertTrue(attendanceService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenAttendanceDoesNotExist() {
        assertFalse(attendanceService.existsById(999999L));
    }

    @Test
    void countAttendances_shouldReturnAttendanceCount() {
        Employee employee1 = createEmployee();
        Employee employee2 = createEmployee();

        createAttendance(employee1.getId());
        createAttendance(employee2.getId());

        assertEquals(2L, attendanceService.countAttendances());
    }
}
