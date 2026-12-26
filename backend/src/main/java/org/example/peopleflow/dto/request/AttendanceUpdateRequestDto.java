 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.AttendanceStatus;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AttendanceUpdateRequestDto {

    @NotNull(message = "Work date is required")
    private LocalDate workDate;

    private LocalDateTime checkIn;

    private LocalDateTime checkOut;

    @PositiveOrZero(message = "Break duration cannot be negative")
    private Integer breakDurationMinutes = 0;

    @PositiveOrZero(message = "Overtime minutes cannot be negative")
    private Integer overtimeMinutes = 0;

    @PositiveOrZero(message = "Total work minutes cannot be negative")
    private Integer totalWorkMinutes = 0;

    @NotNull(message = "Attendance status is required")
    private AttendanceStatus status;

    private String description;

    @NotNull(message = "Employee ID is required")
    @Positive(message = "Employee ID must be a positive number")
    private Long employeeId;

    public AttendanceUpdateRequestDto() {
    }

    public AttendanceUpdateRequestDto(
            LocalDate workDate,
            LocalDateTime checkIn,
            LocalDateTime checkOut,
            Integer breakDurationMinutes,
            Integer overtimeMinutes,
            Integer totalWorkMinutes,
            AttendanceStatus status,
            String description,
            Long employeeId) {

        this.workDate = workDate;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.breakDurationMinutes = breakDurationMinutes;
        this.overtimeMinutes = overtimeMinutes;
        this.totalWorkMinutes = totalWorkMinutes;
        this.status = status;
        this.description = description;
        this.employeeId = employeeId;
    }

    public LocalDate getWorkDate() {
        return workDate;
    }

    public void setWorkDate(LocalDate workDate) {
        this.workDate = workDate;
    }

    public LocalDateTime getCheckIn() {
        return checkIn;
    }

    public void setCheckIn(LocalDateTime checkIn) {
        this.checkIn = checkIn;
    }

    public LocalDateTime getCheckOut() {
        return checkOut;
    }

    public void setCheckOut(LocalDateTime checkOut) {
        this.checkOut = checkOut;
    }

    public Integer getBreakDurationMinutes() {
        return breakDurationMinutes;
    }

    public void setBreakDurationMinutes(Integer breakDurationMinutes) {
        this.breakDurationMinutes = breakDurationMinutes;
    }

    public Integer getOvertimeMinutes() {
        return overtimeMinutes;
    }

    public void setOvertimeMinutes(Integer overtimeMinutes) {
        this.overtimeMinutes = overtimeMinutes;
    }

    public Integer getTotalWorkMinutes() {
        return totalWorkMinutes;
    }

    public void setTotalWorkMinutes(Integer totalWorkMinutes) {
        this.totalWorkMinutes = totalWorkMinutes;
    }

    public AttendanceStatus getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }
}
