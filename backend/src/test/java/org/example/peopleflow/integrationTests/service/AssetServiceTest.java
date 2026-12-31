
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AssetStatus;
import org.example.peopleflow.enums.AssetType;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.AssetRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.service.AssetService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Transactional
class AssetServiceTest {

    @Autowired
    private AssetService assetService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private AssetRepository assetRepository;

    private Employee createEmployee() {
        String unique = UUID.randomUUID().toString();

        Employee employee = new Employee();
        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId(
                "1" + unique.replace("-", "").substring(0, 10)
        );
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        return employeeRepository.save(employee);
    }

    private AssetCreateRequestDto createAssetRequest() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();

        dto.setAssetName("Test Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN-" + UUID.randomUUID());
        dto.setBrand("Dell");
        dto.setModel("Latitude");
        dto.setPurchaseDate(LocalDate.of(2025, 1, 10));
        dto.setAssignmentDate(LocalDate.of(2025, 1, 15));
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Test asset");

        return dto;
    }

    private AssetUpdateRequestDto createUpdateRequest() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();

        dto.setAssetName("Updated Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN-" + UUID.randomUUID());
        dto.setBrand("Lenovo");
        dto.setModel("ThinkPad");
        dto.setPurchaseDate(LocalDate.of(2025, 2, 10));
        dto.setAssignmentDate(LocalDate.of(2025, 2, 15));
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Updated description");

        return dto;
    }

    @Test
    void createAsset_shouldCreateAsset() {
        AssetCreateRequestDto dto = createAssetRequest();

        AssetResponseDto result = assetService.createAsset(dto);

        assertNotNull(result);
        assertNotNull(result.getId());
        assertEquals(dto.getAssetName(), result.getAssetName());
        assertEquals(dto.getSerialNumber(), result.getSerialNumber());
    }

    @Test
    void createAsset_shouldAssignEmployeeAndAssignedBy() {
        Employee employee = createEmployee();
        Employee assignedBy = createEmployee();

        AssetCreateRequestDto dto = createAssetRequest();
        dto.setEmployeeId(employee.getId());
        dto.setAssignedById(assignedBy.getId());

        AssetResponseDto result = assetService.createAsset(dto);

        assertEquals(employee.getId(), result.getEmployeeId());
        assertEquals(assignedBy.getId(), result.getAssignedById());
        assertEquals("Ahmet Yılmaz", result.getEmployeeName());
        assertEquals("Ahmet Yılmaz", result.getAssignedByName());
    }

    @Test
    void createAsset_shouldAllowNullEmployeeIds() {
        AssetCreateRequestDto dto = createAssetRequest();
        dto.setEmployeeId(null);
        dto.setAssignedById(null);

        AssetResponseDto result = assetService.createAsset(dto);

        assertNotNull(result.getId());
        assertNull(result.getEmployeeId());
        assertNull(result.getAssignedById());
    }

    @Test
    void createAsset_shouldThrowWhenSerialNumberAlreadyExists() {
        AssetCreateRequestDto firstRequest = createAssetRequest();
        assetService.createAsset(firstRequest);

        AssetCreateRequestDto secondRequest = createAssetRequest();
        secondRequest.setSerialNumber(firstRequest.getSerialNumber());

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.createAsset(secondRequest)
        );
    }

    @Test
    void createAsset_shouldThrowWhenEmployeeDoesNotExist() {
        AssetCreateRequestDto dto = createAssetRequest();
        dto.setEmployeeId(-1L);

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.createAsset(dto)
        );
    }

    @Test
    void createAsset_shouldThrowWhenAssignedByDoesNotExist() {
        AssetCreateRequestDto dto = createAssetRequest();
        dto.setAssignedById(-1L);

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.createAsset(dto)
        );
    }

    @Test
    void getAllAssets_shouldReturnAllAssets() {
        assetService.createAsset(createAssetRequest());
        assetService.createAsset(createAssetRequest());

        assertTrue(assetService.getAllAssets().size() >= 2);
    }

    @Test
    void getAssetById_shouldReturnAssetWhenExists() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        AssetResponseDto result =
                assetService.getAssetById(saved.getId());

        assertEquals(saved.getId(), result.getId());
        assertEquals(saved.getAssetName(), result.getAssetName());
    }

    @Test
    void getAssetById_shouldThrowWhenAssetDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.getAssetById(-1L)
        );
    }

    @Test
    void getAssetBySerialNumber_shouldReturnAssetWhenExists() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        AssetResponseDto result =
                assetService.getAssetBySerialNumber(saved.getSerialNumber());

        assertEquals(saved.getId(), result.getId());
        assertEquals(saved.getSerialNumber(), result.getSerialNumber());
    }

    @Test
    void getAssetBySerialNumber_shouldThrowWhenAssetDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.getAssetBySerialNumber("UNKNOWN-SERIAL")
        );
    }

    @Test
    void searchByAssetName_shouldReturnMatchingAssets() {
        AssetCreateRequestDto dto = createAssetRequest();
        dto.setAssetName("Special Laptop");

        assetService.createAsset(dto);

        var result = assetService.searchByAssetName("Special");

        assertTrue(result.stream().anyMatch(
                item -> item.getAssetName().equals("Special Laptop")
        ));
    }

    @Test
    void searchByAssetName_shouldReturnEmptyWhenNoMatch() {
        assertTrue(
                assetService.searchByAssetName("Unknown Asset").isEmpty()
        );
    }

    @Test
    void getAssetsByEmployeeId_shouldReturnEmployeeAssets() {
        Employee employee = createEmployee();

        AssetCreateRequestDto dto = createAssetRequest();
        dto.setEmployeeId(employee.getId());

        assetService.createAsset(dto);

        var result = assetService.getAssetsByEmployeeId(employee.getId());

        assertEquals(1, result.size());
        assertEquals(employee.getId(), result.get(0).getEmployeeId());
    }

    @Test
    void getAssetsByAssignedById_shouldReturnAssignedAssets() {
        Employee assignedBy = createEmployee();

        AssetCreateRequestDto dto = createAssetRequest();
        dto.setAssignedById(assignedBy.getId());

        assetService.createAsset(dto);

        var result =
                assetService.getAssetsByAssignedById(assignedBy.getId());

        assertEquals(1, result.size());
        assertEquals(assignedBy.getId(), result.get(0).getAssignedById());
    }

    @Test
    void updateAsset_shouldUpdateAsset() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        AssetUpdateRequestDto dto = createUpdateRequest();

        AssetResponseDto updated =
                assetService.updateAsset(saved.getId(), dto);

        assertEquals("Updated Laptop", updated.getAssetName());
        assertEquals("Lenovo", updated.getBrand());
        assertEquals("ThinkPad", updated.getModel());
    }

    @Test
    void updateAsset_shouldAllowKeepingSameSerialNumber() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        AssetUpdateRequestDto dto = createUpdateRequest();
        dto.setSerialNumber(saved.getSerialNumber());

        AssetResponseDto updated =
                assetService.updateAsset(saved.getId(), dto);

        assertEquals(saved.getSerialNumber(), updated.getSerialNumber());
    }

    @Test
    void updateAsset_shouldThrowWhenAssetDoesNotExist() {
        AssetUpdateRequestDto dto = createUpdateRequest();

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.updateAsset(-1L, dto)
        );
    }

    @Test
    void updateAsset_shouldThrowWhenSerialNumberBelongsToAnotherAsset() {
        AssetResponseDto first =
                assetService.createAsset(createAssetRequest());

        AssetResponseDto second =
                assetService.createAsset(createAssetRequest());

        AssetUpdateRequestDto dto = createUpdateRequest();
        dto.setSerialNumber(first.getSerialNumber());

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.updateAsset(second.getId(), dto)
        );
    }

    @Test
    void updateAsset_shouldThrowWhenEmployeeDoesNotExist() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        AssetUpdateRequestDto dto = createUpdateRequest();
        dto.setEmployeeId(-1L);

        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.updateAsset(saved.getId(), dto)
        );
    }

    @Test
    void deleteAsset_shouldDeleteAsset() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        assetService.deleteAsset(saved.getId());

        assertFalse(assetService.existsById(saved.getId()));
    }

    @Test
    void deleteAsset_shouldThrowWhenAssetDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> assetService.deleteAsset(-1L)
        );
    }

    @Test
    void existsById_shouldReturnTrueWhenAssetExists() {
        AssetResponseDto saved =
                assetService.createAsset(createAssetRequest());

        assertTrue(assetService.existsById(saved.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenAssetDoesNotExist() {
        assertFalse(assetService.existsById(-1L));
    }

    @Test
    void countAssets_shouldReturnAssetCount() {
        assetService.createAsset(createAssetRequest());
        assetService.createAsset(createAssetRequest());

        assertTrue(assetService.countAssets() >= 2);
    }
}
