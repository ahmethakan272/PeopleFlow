
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.DepartmentCreateRequestDto;
import org.example.peopleflow.dto.request.DepartmentUpdateRequestDto;
import org.example.peopleflow.dto.response.DepartmentResponseDto;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.mapper.DepartmentMapper;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class DepartmentMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        DepartmentCreateRequestDto dto = new DepartmentCreateRequestDto();

        dto.setName("Human Resources");
        dto.setDescription("HR Department");

        Employee manager = new Employee();
        manager.setId(1L);

        Department department = DepartmentMapper.toEntity(dto, manager);

        assertEquals("Human Resources", department.getName());
        assertEquals("HR Department", department.getDescription());
        assertSame(manager, department.getManager());
    }

    @Test
    void shouldUpdateExistingEntity() {
        DepartmentUpdateRequestDto dto = new DepartmentUpdateRequestDto();

        dto.setName("Information Technology");
        dto.setDescription("IT Department");

        Employee manager = new Employee();
        manager.setId(2L);

        Department department = new Department();
        department.setName("Old Department");

        DepartmentMapper.updateEntity(dto, department, manager);

        assertEquals("Information Technology", department.getName());
        assertEquals("IT Department", department.getDescription());
        assertSame(manager, department.getManager());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Department department = new Department();

        department.setId(10L);
        department.setName("Human Resources");
        department.setDescription("HR Department");

        Employee manager = new Employee();
        manager.setId(1L);
        manager.setFirstName("Ali");
        manager.setLastName("Yılmaz");

        department.setManager(manager);

        DepartmentResponseDto dto = DepartmentMapper.toResponseDto(department);

        assertEquals(10L, dto.getId());
        assertEquals("Human Resources", dto.getName());
        assertEquals("HR Department", dto.getDescription());
        assertEquals(1L, dto.getManagerId());
        assertEquals("Ali Yılmaz", dto.getManagerName());
    }

    @Test
    void shouldMapEntityWhenManagerIsNull() {
        Department department = new Department();

        department.setId(10L);
        department.setName("Human Resources");
        department.setDescription("HR Department");
        department.setManager(null);

        DepartmentResponseDto dto = DepartmentMapper.toResponseDto(department);

        assertEquals(10L, dto.getId());
        assertEquals("Human Resources", dto.getName());
        assertEquals("HR Department", dto.getDescription());
        assertNull(dto.getManagerId());
        assertNull(dto.getManagerName());
    }
}
