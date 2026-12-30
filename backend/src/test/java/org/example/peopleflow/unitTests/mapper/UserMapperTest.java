package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.RoleName;
import org.example.peopleflow.mapper.UserMapper;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class UserMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        UserCreateRequestDto dto = new UserCreateRequestDto();
        dto.setUsername("ahmet");
        dto.setEmail("ahmet@example.com");
        dto.setPassword("Password123!");
        dto.setRoles(Set.of(RoleName.values()[0]));
        dto.setEnabled(true);

        User user = UserMapper.toEntity(dto);

        assertEquals("ahmet", user.getUsername());
        assertEquals("ahmet@example.com", user.getEmail());
        assertEquals("Password123!", user.getPassword());
        assertEquals(dto.getRoles(), user.getRoles());
        assertTrue(user.isEnabled());
    }

    @Test
    void shouldUpdateExistingEntity() {
        User user = new User();
        user.setPassword("OldPassword123!");

        UserUpdateRequestDto dto = new UserUpdateRequestDto();
        dto.setUsername("mehmet");
        dto.setEmail("mehmet@example.com");
        dto.setRoles(Set.of(RoleName.values()[0]));
        dto.setEnabled(false);

        UserMapper.updateEntity(dto, user);

        assertEquals("mehmet", user.getUsername());
        assertEquals("mehmet@example.com", user.getEmail());
        assertEquals(dto.getRoles(), user.getRoles());
        assertFalse(user.isEnabled());

        // Update sırasında şifrenin değiştirilmediğini kontrol eder.
        assertEquals("OldPassword123!", user.getPassword());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        User user = new User();
        user.setId(1L);
        user.setUsername("ahmet");
        user.setEmail("ahmet@example.com");
        user.setRoles(Set.of(RoleName.values()[0]));
        user.setEnabled(true);

        Employee employee = new Employee();
        employee.setId(2L);
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setEmployeeNumber("EMP001");

        user.setEmployee(employee);

        UserResponseDto dto = UserMapper.toResponseDto(user);

        assertEquals(1L, dto.getId());
        assertEquals("ahmet", dto.getUsername());
        assertEquals("ahmet@example.com", dto.getEmail());
        assertEquals(user.getRoles(), dto.getRoles());
        assertTrue(dto.isEnabled());

        assertNotNull(dto.getEmployee());
        assertEquals(2L, dto.getEmployee().getId());
        assertEquals("Ahmet", dto.getEmployee().getFirstName());
        assertEquals("Yılmaz", dto.getEmployee().getLastName());
        assertEquals("EMP001", dto.getEmployee().getEmployeeNumber());
    }

    @Test
    void shouldMapEntityWhenEmployeeIsNull() {
        User user = new User();
        user.setId(1L);
        user.setUsername("ahmet");
        user.setEmail("ahmet@example.com");
        user.setRoles(Set.of(RoleName.values()[0]));

        UserResponseDto dto = UserMapper.toResponseDto(user);

        assertNull(dto.getEmployee());
    }
}