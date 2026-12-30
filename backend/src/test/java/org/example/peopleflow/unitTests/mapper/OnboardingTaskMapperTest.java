package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.dto.response.OnboardingTaskResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.OnboardingTask;
import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import org.example.peopleflow.mapper.OnboardingTaskMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class OnboardingTaskMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        Employee employee = new Employee();
        employee.setId(1L);

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);

        OnboardingTaskCreateRequestDto dto = new OnboardingTaskCreateRequestDto(
                "İşe Giriş Eğitimi",
                "Yeni çalışan eğitimi",
                OnboardingTaskType.values()[0],
                OnboardingTaskStatus.PENDING,
                LocalDate.of(2026, 12, 30),
                null,
                1L,
                2L
        );

        OnboardingTask task = OnboardingTaskMapper.toEntity(dto, employee, assignedBy);

        assertEquals("İşe Giriş Eğitimi", task.getTitle());
        assertEquals("Yeni çalışan eğitimi", task.getDescription());
        assertEquals(OnboardingTaskType.values()[0], task.getType());
        assertEquals(OnboardingTaskStatus.PENDING, task.getStatus());
        assertEquals(LocalDate.of(2026, 12, 30), task.getDueDate());
        assertNull(task.getCompletedDate());
        assertEquals(employee, task.getEmployee());
        assertEquals(assignedBy, task.getAssignedBy());
    }

    @Test
    void shouldUpdateExistingEntity() {
        Employee employee = new Employee();
        employee.setId(1L);

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);

        OnboardingTask task = new OnboardingTask();

        OnboardingTaskUpdateRequestDto dto = new OnboardingTaskUpdateRequestDto(
                "Güncel Eğitim",
                "Güncel açıklama",
                OnboardingTaskType.values()[0],
                OnboardingTaskStatus.values()[0],
                LocalDate.of(2026, 12, 31),
                LocalDate.of(2026, 12, 30),
                1L,
                2L
        );

        OnboardingTaskMapper.updateEntity(dto, task, employee, assignedBy);

        assertEquals("Güncel Eğitim", task.getTitle());
        assertEquals("Güncel açıklama", task.getDescription());
        assertEquals(OnboardingTaskType.values()[0], task.getType());
        assertEquals(OnboardingTaskStatus.values()[0], task.getStatus());
        assertEquals(LocalDate.of(2026, 12, 31), task.getDueDate());
        assertEquals(LocalDate.of(2026, 12, 30), task.getCompletedDate());
        assertEquals(employee, task.getEmployee());
        assertEquals(assignedBy, task.getAssignedBy());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);
        assignedBy.setFirstName("Mehmet");
        assignedBy.setLastName("Demir");

        OnboardingTask task = new OnboardingTask();
        task.setId(10L);
        task.setTitle("İşe Giriş Eğitimi");
        task.setDescription("Yeni çalışan eğitimi");
        task.setType(OnboardingTaskType.values()[0]);
        task.setStatus(OnboardingTaskStatus.PENDING);
        task.setDueDate(LocalDate.of(2026, 12, 30));
        task.setCompletedDate(LocalDate.of(2026, 12, 29));
        task.setEmployee(employee);
        task.setAssignedBy(assignedBy);

        OnboardingTaskResponseDto dto = OnboardingTaskMapper.toResponseDto(task);

        assertEquals(10L, dto.getId());
        assertEquals("İşe Giriş Eğitimi", dto.getTitle());
        assertEquals("Yeni çalışan eğitimi", dto.getDescription());
        assertEquals(OnboardingTaskType.values()[0], dto.getType());
        assertEquals(OnboardingTaskStatus.PENDING, dto.getStatus());
        assertEquals(LocalDate.of(2026, 12, 30), dto.getDueDate());
        assertEquals(LocalDate.of(2026, 12, 29), dto.getCompletedDate());
        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ahmet Yılmaz", dto.getEmployeeName());
        assertEquals(2L, dto.getAssignedById());
        assertEquals("Mehmet Demir", dto.getAssignedByName());
    }
}