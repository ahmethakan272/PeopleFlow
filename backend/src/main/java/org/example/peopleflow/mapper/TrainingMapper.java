package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.dto.response.TrainingResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Training;

public class TrainingMapper {

    public static Training toEntity(
            TrainingCreateRequestDto dto,
            Employee employee) {

        Training training = new Training();

        training.setTitle(dto.getTitle());
        training.setDescription(dto.getDescription());
        training.setInstructor(dto.getInstructor());
        training.setProvider(dto.getProvider());
        training.setStartDate(dto.getStartDate());
        training.setEndDate(dto.getEndDate());
        training.setDurationHours(dto.getDurationHours());
        training.setStatus(dto.getStatus());
        training.setEmployee(employee);
        training.setCertificate(dto.getCertificate());

        return training;
    }

    public static void updateEntity(
            TrainingUpdateRequestDto dto,
            Training training,
            Employee employee) {

        training.setTitle(dto.getTitle());
        training.setDescription(dto.getDescription());
        training.setInstructor(dto.getInstructor());
        training.setProvider(dto.getProvider());
        training.setStartDate(dto.getStartDate());
        training.setEndDate(dto.getEndDate());
        training.setDurationHours(dto.getDurationHours());
        training.setStatus(dto.getStatus());
        training.setEmployee(employee);
        training.setCertificate(dto.getCertificate());
    }

    public static TrainingResponseDto toResponseDto(Training training) {

        Long employeeId = null;
        String employeeName = null;

        if (training.getEmployee() != null) {
            employeeId = training.getEmployee().getId();
            employeeName = training.getEmployee().getFirstName()
                    + " " + training.getEmployee().getLastName();
        }

        return new TrainingResponseDto(
                training.getId(),
                training.getTitle(),
                training.getDescription(),
                training.getInstructor(),
                training.getProvider(),
                training.getStartDate(),
                training.getEndDate(),
                training.getDurationHours(),
                training.getStatus(),
                employeeId,
                employeeName,
                training.getCertificate(),
                training.getCreatedAt(),
                training.getUpdatedAt()
        );
    }
}
