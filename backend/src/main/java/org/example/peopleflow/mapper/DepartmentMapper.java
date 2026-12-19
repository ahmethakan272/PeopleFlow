package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.example.peopleflow.dto.response.DepartmentResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;

public class DepartmentMapper {

    // Create Request DTO -> Department Entity
    public static Department toEntity(
            DepartmentCreateRequestDto dto,
            Employee manager) {

        Department department = new Department();

        department.setName(dto.getName());
        department.setDescription(dto.getDescription());
        department.setManager(manager);

        return department;
    }

    // Update Request DTO -> Existing Department Entity
    public static void updateEntity(
            DepartmentUpdateRequestDto dto,
            Department department,
            Employee manager) {

        department.setName(dto.getName());
        department.setDescription(dto.getDescription());
        department.setManager(manager);
    }

    // Department Entity -> Response DTO
    public static DepartmentResponseDto toResponseDto(
            Department department) {

        DepartmentResponseDto dto = new DepartmentResponseDto();

        dto.setId(department.getId());
        dto.setName(department.getName());
        dto.setDescription(department.getDescription());

        if (department.getManager() != null) {
            dto.setManagerId(department.getManager().getId());

            dto.setManagerName(
                    department.getManager().getFirstName()
                            + " "
                            + department.getManager().getLastName()
            );
        }

        dto.setCreatedAt(department.getCreatedAt());
        dto.setUpdatedAt(department.getUpdatedAt());

        return dto;
    }
}
