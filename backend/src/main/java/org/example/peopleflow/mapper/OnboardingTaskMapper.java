 package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.OnboardingTaskCreateRequestDto;
import org.example.peopleflow.dto.request.OnboardingTaskUpdateRequestDto;
import org.example.peopleflow.dto.response.OnboardingTaskResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.OnboardingTask;

public class OnboardingTaskMapper {

    public static OnboardingTask toEntity(
            OnboardingTaskCreateRequestDto dto,
            Employee employee,
            Employee assignedBy) {

        OnboardingTask task = new OnboardingTask();

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setType(dto.getType());
        task.setStatus(dto.getStatus());
        task.setDueDate(dto.getDueDate());
        task.setCompletedDate(dto.getCompletedDate());
        task.setEmployee(employee);
        task.setAssignedBy(assignedBy);

        return task;
    }

    public static void updateEntity(
            OnboardingTaskUpdateRequestDto dto,
            OnboardingTask task,
            Employee employee,
            Employee assignedBy) {

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setType(dto.getType());
        task.setStatus(dto.getStatus());
        task.setDueDate(dto.getDueDate());
        task.setCompletedDate(dto.getCompletedDate());
        task.setEmployee(employee);
        task.setAssignedBy(assignedBy);
    }

    public static OnboardingTaskResponseDto toResponseDto(OnboardingTask task) {

        Long employeeId = null;
        String employeeName = null;

        if (task.getEmployee() != null) {
            employeeId = task.getEmployee().getId();
            employeeName = task.getEmployee().getFirstName()
                    + " " + task.getEmployee().getLastName();
        }

        Long assignedById = null;
        String assignedByName = null;

        if (task.getAssignedBy() != null) {
            assignedById = task.getAssignedBy().getId();
            assignedByName = task.getAssignedBy().getFirstName()
                    + " " + task.getAssignedBy().getLastName();
        }

        return new OnboardingTaskResponseDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getType(),
                task.getStatus(),
                task.getDueDate(),
                task.getCompletedDate(),
                employeeId,
                employeeName,
                assignedById,
                assignedByName,
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}
