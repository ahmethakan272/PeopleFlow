 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.AttendanceCreateRequestDto;
import org.example.peopleflow.dto.request.AttendanceUpdateRequestDto;
import org.example.peopleflow.dto.response.AttendanceResponseDto;
import org.example.peopleflow.entity.Attendance;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.mapper.AttendanceMapper;
import org.example.peopleflow.repository.AttendanceRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public AttendanceResponseDto createAttendance(
            AttendanceCreateRequestDto dto) {

        Employee employee = findEmployee(dto.getEmployeeId());

        checkDuplicateAttendance(employee.getId(), dto.getWorkDate(), null);

        Attendance attendance = AttendanceMapper.toEntity(dto, employee);

        return AttendanceMapper.toResponseDto(
                attendanceRepository.save(attendance)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<AttendanceResponseDto> getAllAttendances() {
        return attendanceRepository.findAll()
                .stream()
                .map(AttendanceMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public AttendanceResponseDto getAttendanceById(Long id) {
        Attendance attendance = findAttendance(id);
        return AttendanceMapper.toResponseDto(attendance);
    }

    // Get By Employee ID
    @Transactional(readOnly = true)
    public List<AttendanceResponseDto> getAttendancesByEmployeeId(
            Long employeeId) {

        return attendanceRepository.findByEmployeeId(employeeId)
                .stream()
                .map(AttendanceMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Work Date
    @Transactional(readOnly = true)
    public List<AttendanceResponseDto> getAttendancesByWorkDate(
            LocalDate workDate) {

        return attendanceRepository.findByWorkDate(workDate)
                .stream()
                .map(AttendanceMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID And Work Date
    @Transactional(readOnly = true)
    public AttendanceResponseDto getAttendanceByEmployeeIdAndWorkDate(
            Long employeeId,
            LocalDate workDate) {

        Attendance attendance = attendanceRepository
                .findByEmployeeIdAndWorkDate(employeeId, workDate)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Attendance record not found."
                ));

        return AttendanceMapper.toResponseDto(attendance);
    }

    // Get By Status
    @Transactional(readOnly = true)
    public List<AttendanceResponseDto> getAttendancesByStatus(
            String status) {

        return attendanceRepository.findByStatus(status)
                .stream()
                .map(AttendanceMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public AttendanceResponseDto updateAttendance(
            Long id,
            AttendanceUpdateRequestDto dto) {

        Attendance attendance = findAttendance(id);
        Employee employee = findEmployee(dto.getEmployeeId());

        checkDuplicateAttendance(
                employee.getId(),
                dto.getWorkDate(),
                attendance.getId()
        );

        AttendanceMapper.updateEntity(dto, attendance, employee);

        return AttendanceMapper.toResponseDto(
                attendanceRepository.update(attendance)
        );
    }

    // Delete By ID
    public void deleteAttendance(Long id) {
        Attendance attendance = findAttendance(id);
        attendanceRepository.delete(attendance);
    }

    // Delete All
    public void deleteAllAttendances() {
        attendanceRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return attendanceRepository.existsById(id);
    }

    // Count
    @Transactional(readOnly = true)
    public long countAttendances() {
        return attendanceRepository.count();
    }

    // Helper: Find Attendance
    private Attendance findAttendance(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Attendance not found with ID: " + id
                ));
    }

    // Helper: Find Employee
    private Employee findEmployee(Long employeeId) {
        return employeeRepository.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Employee not found with ID: " + employeeId
                ));
    }

    // Helper: Check Duplicate Attendance
    private void checkDuplicateAttendance(
            Long employeeId,
            LocalDate workDate,
            Long currentAttendanceId) {

        attendanceRepository
                .findByEmployeeIdAndWorkDate(employeeId, workDate)
                .ifPresent(existingAttendance -> {
                    if (currentAttendanceId == null
                            || !existingAttendance.getId()
                            .equals(currentAttendanceId)) {

                        throw new IllegalArgumentException(
                                "Attendance already exists for this employee and date."
                        );
                    }
                });
    }
}
