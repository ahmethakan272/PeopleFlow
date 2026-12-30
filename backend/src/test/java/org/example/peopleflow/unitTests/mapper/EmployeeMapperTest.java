
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.EmployeeCreateRequestDto;
import org.example.peopleflow.dto.request.EmployeeUpdateRequestDto;
import org.example.peopleflow.dto.response.EmployeeResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.mapper.EmployeeMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class EmployeeMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        EmployeeCreateRequestDto dto = new EmployeeCreateRequestDto();

        dto.setFirstName("Ali");
        dto.setLastName("Yılmaz");
        dto.setNationalId("12345678901");
        dto.setEmployeeNumber("EMP001");
        dto.setEmail("ali@example.com");
        dto.setPhoneNumber("05551234567");
        dto.setHireDate(LocalDate.of(2025, 1, 1));
        dto.setTerminationDate(null);
        dto.setAddress("Istanbul");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        Department department = new Department();
        department.setId(1L);

        User user = new User();
        user.setId(2L);

        Position position = new Position();
        position.setId(3L);

        Employee employee = EmployeeMapper.toEntity(
                dto, department, user, position
        );

        assertEquals(dto.getFirstName(), employee.getFirstName());
        assertEquals(dto.getLastName(), employee.getLastName());
        assertEquals(dto.getNationalId(), employee.getNationalId());
        assertEquals(dto.getEmployeeNumber(), employee.getEmployeeNumber());
        assertEquals(dto.getEmail(), employee.getEmail());
        assertEquals(dto.getPhoneNumber(), employee.getPhoneNumber());
        assertEquals(dto.getHireDate(), employee.getHireDate());
        assertEquals(dto.getTerminationDate(), employee.getTerminationDate());
        assertEquals(dto.getAddress(), employee.getAddress());
        assertEquals(dto.getGender(), employee.getGender());
        assertEquals(dto.getStatus(), employee.getStatus());

        assertSame(department, employee.getDepartment());
        assertSame(user, employee.getUser());
        assertSame(position, employee.getPosition());
    }

    @Test
    void shouldUpdateExistingEntity() {
        EmployeeUpdateRequestDto dto = new EmployeeUpdateRequestDto();

        dto.setFirstName("Mehmet");
        dto.setLastName("Demir");
        dto.setNationalId("98765432109");
        dto.setEmployeeNumber("EMP002");
        dto.setEmail("mehmet@example.com");
        dto.setPhoneNumber("05559876543");
        dto.setHireDate(LocalDate.of(2024, 5, 1));
        dto.setTerminationDate(LocalDate.of(2026, 1, 1));
        dto.setAddress("Ankara");
        dto.setGender(Gender.values()[0]);
        dto.setStatus(EmployeeStatus.ACTIVE);

        Department department = new Department();
        department.setId(4L);

        User user = new User();
        user.setId(5L);

        Position position = new Position();
        position.setId(6L);

        Employee employee = new Employee();

        EmployeeMapper.updateEntity(
                dto, employee, department, user, position
        );

        assertEquals(dto.getFirstName(), employee.getFirstName());
        assertEquals(dto.getLastName(), employee.getLastName());
        assertEquals(dto.getNationalId(), employee.getNationalId());
        assertEquals(dto.getEmployeeNumber(), employee.getEmployeeNumber());
        assertEquals(dto.getEmail(), employee.getEmail());
        assertEquals(dto.getPhoneNumber(), employee.getPhoneNumber());
        assertEquals(dto.getHireDate(), employee.getHireDate());
        assertEquals(dto.getTerminationDate(), employee.getTerminationDate());
        assertEquals(dto.getAddress(), employee.getAddress());
        assertEquals(dto.getGender(), employee.getGender());
        assertEquals(dto.getStatus(), employee.getStatus());

        assertSame(department, employee.getDepartment());
        assertSame(user, employee.getUser());
        assertSame(position, employee.getPosition());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Employee employee = new Employee();

        employee.setId(10L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");
        employee.setNationalId("12345678901");
        employee.setEmployeeNumber("EMP001");
        employee.setEmail("ali@example.com");
        employee.setPhoneNumber("05551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setTerminationDate(null);
        employee.setAddress("Istanbul");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        Position position = new Position();
        position.setId(3L);
        position.setTitle("Software Developer");
        employee.setPosition(position);

        Department department = new Department();
        department.setId(1L);
        department.setName("IT");
        employee.setDepartment(department);

        User user = new User();
        user.setId(2L);
        user.setUsername("ali123");
        employee.setUser(user);

        LocalDateTime createdAt = LocalDateTime.of(2025, 1, 1, 10, 0);
        LocalDateTime updatedAt = LocalDateTime.of(2025, 2, 1, 10, 0);

        employee.setCreatedAt(createdAt);
        employee.setUpdatedAt(updatedAt);

        EmployeeResponseDto dto = EmployeeMapper.toResponseDto(employee);

        assertEquals(10L, dto.getId());
        assertEquals("Ali", dto.getFirstName());
        assertEquals("Yılmaz", dto.getLastName());
        assertEquals("12345678901", dto.getNationalId());
        assertEquals("EMP001", dto.getEmployeeNumber());
        assertEquals("ali@example.com", dto.getEmail());
        assertEquals("05551234567", dto.getPhoneNumber());

        assertEquals(3L, dto.getPositionId());
        assertEquals("Software Developer", dto.getPositionName());

        assertEquals(employee.getHireDate(), dto.getHireDate());
        assertEquals(employee.getTerminationDate(), dto.getTerminationDate());
        assertEquals("Istanbul", dto.getAddress());
        assertEquals(employee.getGender(), dto.getGender());
        assertEquals(employee.getStatus(), dto.getStatus());

        assertEquals(1L, dto.getDepartmentId());
        assertEquals("IT", dto.getDepartmentName());

        assertEquals(2L, dto.getUserId());
        assertEquals("ali123", dto.getUsername());

        assertEquals(createdAt, dto.getCreatedAt());
        assertEquals(updatedAt, dto.getUpdatedAt());
    }

    @Test
    void shouldMapEntityWhenRelationshipsAreNull() {
        Employee employee = new Employee();

        employee.setId(10L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");
        employee.setPosition(null);
        employee.setDepartment(null);
        employee.setUser(null);

        EmployeeResponseDto dto = EmployeeMapper.toResponseDto(employee);

        assertEquals(10L, dto.getId());

        assertNull(dto.getPositionId());
        assertNull(dto.getPositionName());

        assertNull(dto.getDepartmentId());
        assertNull(dto.getDepartmentName());

        assertNull(dto.getUserId());
        assertNull(dto.getUsername());
    }
}
