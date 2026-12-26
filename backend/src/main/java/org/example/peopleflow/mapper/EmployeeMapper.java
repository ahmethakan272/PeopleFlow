package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
import org.example.peopleflow.dto.response.EmployeeResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.User;

public class EmployeeMapper {

    // CREATE DTO -> ENTITY
    public static Employee toEntity(
            EmployeeCreateRequestDto dto,
            Department department,
            User user,
            Position position) {

        Employee employee = new Employee();

        employee.setFirstName(dto.getFirstName());
        employee.setLastName(dto.getLastName());
        employee.setNationalId(dto.getNationalId());
        employee.setEmployeeNumber(dto.getEmployeeNumber());
        employee.setEmail(dto.getEmail());
        employee.setPhoneNumber(dto.getPhoneNumber());
        employee.setPosition(position);
        employee.setHireDate(dto.getHireDate());
        employee.setTerminationDate(dto.getTerminationDate());
        employee.setAddress(dto.getAddress());
        employee.setGender(dto.getGender());
        employee.setStatus(dto.getStatus());
        employee.setDepartment(department);
        employee.setUser(user);

        return employee;
    }

    // UPDATE DTO -> EXISTING ENTITY
    public static void updateEntity(
            EmployeeUpdateRequestDto dto,
            Employee employee,
            Department department,
            User user,
            Position position) {

        employee.setFirstName(dto.getFirstName());
        employee.setLastName(dto.getLastName());
        employee.setNationalId(dto.getNationalId());
        employee.setEmployeeNumber(dto.getEmployeeNumber());
        employee.setEmail(dto.getEmail());
        employee.setPhoneNumber(dto.getPhoneNumber());
        employee.setPosition(position);
        employee.setHireDate(dto.getHireDate());
        employee.setTerminationDate(dto.getTerminationDate());
        employee.setAddress(dto.getAddress());
        employee.setGender(dto.getGender());
        employee.setStatus(dto.getStatus());
        employee.setDepartment(department);
        employee.setUser(user);
    }

    // ENTITY -> RESPONSE DTO
    public static EmployeeResponseDto toResponseDto(Employee employee) {

        EmployeeResponseDto dto = new EmployeeResponseDto();

        dto.setId(employee.getId());
        dto.setFirstName(employee.getFirstName());
        dto.setLastName(employee.getLastName());
        dto.setNationalId(employee.getNationalId());
        dto.setEmployeeNumber(employee.getEmployeeNumber());
        dto.setEmail(employee.getEmail());
        dto.setPhoneNumber(employee.getPhoneNumber());

        if (employee.getPosition() != null) {
            dto.setPositionId(employee.getPosition().getId());
            dto.setPositionName(employee.getPosition().getTitle());
        }

        dto.setHireDate(employee.getHireDate());
        dto.setTerminationDate(employee.getTerminationDate());
        dto.setAddress(employee.getAddress());
        dto.setGender(employee.getGender());
        dto.setStatus(employee.getStatus());

        if (employee.getDepartment() != null) {
            dto.setDepartmentId(employee.getDepartment().getId());
            dto.setDepartmentName(employee.getDepartment().getName());
        }

        if (employee.getUser() != null) {
            dto.setUserId(employee.getUser().getId());
            dto.setUsername(employee.getUser().getUsername());
        }

        dto.setCreatedAt(employee.getCreatedAt());
        dto.setUpdatedAt(employee.getUpdatedAt());

        return dto;
    }
}
