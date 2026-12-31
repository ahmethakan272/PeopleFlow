package org.example.peopleflow.integrationTests.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Asset;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.enums.AssetType;
import org.example.peopleflow.enums.EmployeeStatus;
import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.repository.AssetRepository;
import org.example.peopleflow.repository.impl.AssetRepositoryImp;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(AssetRepositoryImp.class)
class AssetRepositoryTest {

    @Autowired
    private AssetRepository assetRepository;

    @PersistenceContext
    private EntityManager entityManager;

    // Test için Employee oluşturur.
    private Employee createEmployee() {
        Employee employee = new Employee();
        String unique = UUID.randomUUID().toString();

        employee.setFirstName("Ahmet");
        employee.setLastName("Yılmaz");
        employee.setNationalId("1" + unique.replace("-", "").substring(0, 10));
        employee.setEmployeeNumber("EMP-" + unique.substring(0, 8));
        employee.setEmail(unique.substring(0, 8) + "@test.com");
        employee.setPhoneNumber("5551234567");
        employee.setHireDate(LocalDate.of(2025, 1, 1));
        employee.setAddress("Test Address");
        employee.setGender(Gender.values()[0]);
        employee.setStatus(EmployeeStatus.ACTIVE);

        entityManager.persist(employee);
        return employee;
    }

    // Test için Asset oluşturur.
    private Asset createAsset() {
        Asset asset = new Asset();
        String unique = UUID.randomUUID().toString();

        asset.setAssetName("Test Laptop");
        asset.setAssetType(AssetType.values()[0]);
        asset.setSerialNumber("SN-" + unique);
        asset.setBrand("Test Brand");
        asset.setModel("Test Model");
        asset.setPurchaseDate(LocalDate.of(2025, 1, 1));
        asset.setDescription("Test description");

        return asset;
    }

    // SAVE

    @Test
    void save_shouldSaveAsset() {
        Asset asset = createAsset();

        Asset saved = assetRepository.save(asset);

        assertNotNull(saved.getId());
        assertEquals(asset.getAssetName(), saved.getAssetName());
        assertNotNull(saved.getCreatedAt());
    }

    // FIND ALL

    @Test
    void findAll_shouldReturnAllAssets() {
        assetRepository.save(createAsset());
        assetRepository.save(createAsset());

        assertEquals(2, assetRepository.findAll().size());
    }

    // FIND BY ID

    @Test
    void findById_shouldReturnAssetWhenExists() {
        Asset asset = assetRepository.save(createAsset());

        var result = assetRepository.findById(asset.getId());

        assertTrue(result.isPresent());
        assertEquals(asset.getAssetName(), result.get().getAssetName());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        var result = assetRepository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY SERIAL NUMBER

    @Test
    void findBySerialNumber_shouldReturnAssetWhenExists() {
        Asset asset = assetRepository.save(createAsset());

        var result = assetRepository.findBySerialNumber(
                asset.getSerialNumber()
        );

        assertTrue(result.isPresent());
        assertEquals(asset.getId(), result.get().getId());
    }

    @Test
    void findBySerialNumber_shouldReturnEmptyWhenNotExists() {
        var result = assetRepository.findBySerialNumber("NON-EXISTING-SERIAL");

        assertTrue(result.isEmpty());
    }

    // FIND BY ASSET NAME CONTAINING

    @Test
    void findByAssetNameContaining_shouldReturnMatchingAssets() {
        Asset asset = createAsset();
        asset.setAssetName("Office Laptop");

        assetRepository.save(asset);

        var result = assetRepository.findByAssetNameContaining("laptop");

        assertEquals(1, result.size());
        assertEquals(asset.getAssetName(), result.get(0).getAssetName());
    }

    @Test
    void findByAssetNameContaining_shouldReturnEmptyWhenNoMatch() {
        assetRepository.save(createAsset());

        var result = assetRepository.findByAssetNameContaining(
                "NonExistingAsset"
        );

        assertTrue(result.isEmpty());
    }

    // FIND BY EMPLOYEE ID

    @Test
    void findByEmployeeId_shouldReturnAssetsOfEmployee() {
        Employee employee = createEmployee();

        Asset asset = createAsset();
        asset.setEmployee(employee);

        assetRepository.save(asset);

        var result = assetRepository.findByEmployeeId(employee.getId());

        assertEquals(1, result.size());
        assertEquals(asset.getId(), result.get(0).getId());
    }

    @Test
    void findByEmployeeId_shouldReturnEmptyWhenNoAssetsExist() {
        var result = assetRepository.findByEmployeeId(-1L);

        assertTrue(result.isEmpty());
    }

    // FIND BY ASSIGNED BY ID

    @Test
    void findByAssignedById_shouldReturnAssetsAssignedByEmployee() {
        Employee assignedBy = createEmployee();

        Asset asset = createAsset();
        asset.setAssignedBy(assignedBy);

        assetRepository.save(asset);

        var result = assetRepository.findByAssignedById(assignedBy.getId());

        assertEquals(1, result.size());
        assertEquals(asset.getId(), result.get(0).getId());
    }

    @Test
    void findByAssignedById_shouldReturnEmptyWhenNoAssetsExist() {
        var result = assetRepository.findByAssignedById(-1L);

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void update_shouldUpdateAsset() {
        Asset asset = assetRepository.save(createAsset());

        asset.setAssetName("Updated Laptop");

        Asset updated = assetRepository.update(asset);

        assertEquals("Updated Laptop", updated.getAssetName());
    }

    // DELETE BY ID

    @Test
    void deleteById_shouldDeleteAssetWhenExists() {
        Asset asset = assetRepository.save(createAsset());

        assetRepository.deleteById(asset.getId());

        assertFalse(assetRepository.existsById(asset.getId()));
    }

    @Test
    void deleteById_shouldDoNothingWhenNotExists() {
        assertDoesNotThrow(() -> assetRepository.deleteById(-1L));
    }

    // DELETE

    @Test
    void delete_shouldDeleteAsset() {
        Asset asset = assetRepository.save(createAsset());

        assetRepository.delete(asset);

        assertFalse(assetRepository.existsById(asset.getId()));
    }

    // DELETE ALL

    @Test
    void deleteAll_shouldDeleteAllAssets() {
        assetRepository.save(createAsset());
        assetRepository.save(createAsset());

        assetRepository.deleteAll();

        assertEquals(0, assetRepository.count());
    }

    // EXISTS BY ID

    @Test
    void existsById_shouldReturnTrueWhenExists() {
        Asset asset = assetRepository.save(createAsset());

        assertTrue(assetRepository.existsById(asset.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotExists() {
        assertFalse(assetRepository.existsById(-1L));
    }

    // EXISTS BY SERIAL NUMBER

    @Test
    void existsBySerialNumber_shouldReturnTrueWhenExists() {
        Asset asset = assetRepository.save(createAsset());

        assertTrue(
                assetRepository.existsBySerialNumber(asset.getSerialNumber())
        );
    }

    @Test
    void existsBySerialNumber_shouldReturnFalseWhenNotExists() {
        assertFalse(
                assetRepository.existsBySerialNumber("NON-EXISTING-SERIAL")
        );
    }

    // COUNT

    @Test
    void count_shouldReturnAssetCount() {
        assetRepository.save(createAsset());
        assetRepository.save(createAsset());

        assertEquals(2, assetRepository.count());
    }
}