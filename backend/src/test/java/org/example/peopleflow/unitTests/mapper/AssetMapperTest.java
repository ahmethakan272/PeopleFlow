
package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.entity.Asset;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AssetStatus;
import org.example.peopleflow.enums.AssetType;
import org.example.peopleflow.mapper.AssetMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class AssetMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();

        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN123");
        dto.setBrand("Lenovo");
        dto.setModel("ThinkPad");
        dto.setPurchaseDate(LocalDate.of(2026, 1, 1));
        dto.setAssignmentDate(LocalDate.of(2026, 1, 5));
        dto.setReturnDate(null);
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Test asset");

        Employee employee = new Employee();
        employee.setId(1L);

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);

        Asset asset = AssetMapper.toEntity(dto, employee, assignedBy);

        assertEquals("Laptop", asset.getAssetName());
        assertEquals(dto.getAssetType(), asset.getAssetType());
        assertEquals("SN123", asset.getSerialNumber());
        assertEquals("Lenovo", asset.getBrand());
        assertEquals("ThinkPad", asset.getModel());
        assertEquals(dto.getPurchaseDate(), asset.getPurchaseDate());
        assertEquals(dto.getAssignmentDate(), asset.getAssignmentDate());
        assertNull(asset.getReturnDate());
        assertEquals(AssetStatus.AVAILABLE, asset.getStatus());
        assertEquals("Test asset", asset.getDescription());
        assertSame(employee, asset.getEmployee());
        assertSame(assignedBy, asset.getAssignedBy());
    }

    @Test
    void shouldUpdateExistingEntity() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();

        dto.setAssetName("Updated Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN456");
        dto.setBrand("Dell");
        dto.setModel("Latitude");
        dto.setPurchaseDate(LocalDate.of(2026, 2, 1));
        dto.setAssignmentDate(LocalDate.of(2026, 2, 5));
        dto.setReturnDate(null);
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Updated description");

        Asset asset = new Asset();
        asset.setAssetName("Old Laptop");

        Employee employee = new Employee();
        employee.setId(1L);

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);

        AssetMapper.updateEntity(dto, asset, employee, assignedBy);

        assertEquals("Updated Laptop", asset.getAssetName());
        assertEquals(dto.getAssetType(), asset.getAssetType());
        assertEquals("SN456", asset.getSerialNumber());
        assertEquals("Dell", asset.getBrand());
        assertEquals("Latitude", asset.getModel());
        assertEquals(dto.getPurchaseDate(), asset.getPurchaseDate());
        assertEquals(dto.getAssignmentDate(), asset.getAssignmentDate());
        assertNull(asset.getReturnDate());
        assertEquals(AssetStatus.AVAILABLE, asset.getStatus());
        assertEquals("Updated description", asset.getDescription());
        assertSame(employee, asset.getEmployee());
        assertSame(assignedBy, asset.getAssignedBy());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Asset asset = new Asset();

        asset.setId(10L);
        asset.setAssetName("Laptop");
        asset.setAssetType(AssetType.values()[0]);
        asset.setSerialNumber("SN123");
        asset.setBrand("Lenovo");
        asset.setModel("ThinkPad");
        asset.setPurchaseDate(LocalDate.of(2026, 1, 1));
        asset.setAssignmentDate(LocalDate.of(2026, 1, 5));
        asset.setReturnDate(null);
        asset.setStatus(AssetStatus.AVAILABLE);
        asset.setDescription("Test asset");

        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Ali");
        employee.setLastName("Yılmaz");

        Employee assignedBy = new Employee();
        assignedBy.setId(2L);
        assignedBy.setFirstName("Ayşe");
        assignedBy.setLastName("Demir");

        asset.setEmployee(employee);
        asset.setAssignedBy(assignedBy);

        AssetResponseDto dto = AssetMapper.toResponseDto(asset);

        assertEquals(10L, dto.getId());
        assertEquals("Laptop", dto.getAssetName());
        assertEquals(asset.getAssetType(), dto.getAssetType());
        assertEquals("SN123", dto.getSerialNumber());
        assertEquals("Lenovo", dto.getBrand());
        assertEquals("ThinkPad", dto.getModel());
        assertEquals(asset.getPurchaseDate(), dto.getPurchaseDate());
        assertEquals(asset.getAssignmentDate(), dto.getAssignmentDate());
        assertNull(dto.getReturnDate());
        assertEquals(AssetStatus.AVAILABLE, dto.getStatus());
        assertEquals("Test asset", dto.getDescription());

        assertEquals(1L, dto.getEmployeeId());
        assertEquals("Ali Yılmaz", dto.getEmployeeName());

        assertEquals(2L, dto.getAssignedById());
        assertEquals("Ayşe Demir", dto.getAssignedByName());

    }

    @Test
    void shouldMapEntityWhenEmployeesAreNull() {
        Asset asset = new Asset();

        asset.setAssetName("Laptop");
        asset.setAssetType(AssetType.values()[0]);
        asset.setStatus(AssetStatus.AVAILABLE);

        asset.setEmployee(null);
        asset.setAssignedBy(null);

        AssetResponseDto dto = AssetMapper.toResponseDto(asset);

        assertEquals("Laptop", dto.getAssetName());
        assertNull(dto.getEmployeeId());
        assertNull(dto.getEmployeeName());
        assertNull(dto.getAssignedById());
        assertNull(dto.getAssignedByName());
    }
}
