 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.entity.Asset;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.mapper.AssetMapper;
import org.example.peopleflow.repository.AssetRepository;
import org.example.peopleflow.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class AssetService {

    private final AssetRepository assetRepository;
    private final EmployeeRepository employeeRepository;

    public AssetService(
            AssetRepository assetRepository,
            EmployeeRepository employeeRepository
    ) {
        this.assetRepository = assetRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public AssetResponseDto createAsset(AssetCreateRequestDto dto) {

        checkSerialNumber(dto.getSerialNumber(), null);

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee assignedBy = findEmployee(dto.getAssignedById());

        Asset asset = AssetMapper.toEntity(dto, employee, assignedBy);

        return AssetMapper.toResponseDto(
                assetRepository.save(asset)
        );
    }

    // Read All
    @Transactional(readOnly = true)
    public List<AssetResponseDto> getAllAssets() {

        return assetRepository.findAll()
                .stream()
                .map(AssetMapper::toResponseDto)
                .toList();
    }

    // Read By ID
    @Transactional(readOnly = true)
    public AssetResponseDto getAssetById(Long id) {

        Asset asset = assetRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Asset not found: " + id)
                );

        return AssetMapper.toResponseDto(asset);
    }

    // Read By Serial Number
    @Transactional(readOnly = true)
    public AssetResponseDto getAssetBySerialNumber(String serialNumber) {

        Asset asset = assetRepository.findBySerialNumber(serialNumber)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Asset not found with serial number: " + serialNumber
                        )
                );

        return AssetMapper.toResponseDto(asset);
    }

    // Search By Asset Name
    @Transactional(readOnly = true)
    public List<AssetResponseDto> searchByAssetName(String assetName) {

        return assetRepository.findByAssetNameContaining(assetName)
                .stream()
                .map(AssetMapper::toResponseDto)
                .toList();
    }

    // Read By Employee
    @Transactional(readOnly = true)
    public List<AssetResponseDto> getAssetsByEmployeeId(Long employeeId) {

        return assetRepository.findByEmployeeId(employeeId)
                .stream()
                .map(AssetMapper::toResponseDto)
                .toList();
    }

    // Read By Assigned By
    @Transactional(readOnly = true)
    public List<AssetResponseDto> getAssetsByAssignedById(Long assignedById) {

        return assetRepository.findByAssignedById(assignedById)
                .stream()
                .map(AssetMapper::toResponseDto)
                .toList();
    }

    // Update
    public AssetResponseDto updateAsset(
            Long id,
            AssetUpdateRequestDto dto
    ) {

        Asset asset = assetRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Asset not found: " + id)
                );

        checkSerialNumber(dto.getSerialNumber(), id);

        Employee employee = findEmployee(dto.getEmployeeId());
        Employee assignedBy = findEmployee(dto.getAssignedById());

        AssetMapper.updateEntity(dto, asset, employee, assignedBy);

        return AssetMapper.toResponseDto(
                assetRepository.update(asset)
        );
    }

    // Delete
    public void deleteAsset(Long id) {

        if (!assetRepository.existsById(id)) {
            throw new IllegalArgumentException("Asset not found: " + id);
        }

        assetRepository.deleteById(id);
    }

    // Exists
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return assetRepository.existsById(id);
    }

    // Count
    @Transactional(readOnly = true)
    public long countAssets() {
        return assetRepository.count();
    }

    // Helper: Find Employee
    private Employee findEmployee(Long employeeId) {

        if (employeeId == null) {
            return null;
        }

        return employeeRepository.findById(employeeId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Employee not found: " + employeeId
                        )
                );
    }

    // Helper: Check Serial Number
    private void checkSerialNumber(String serialNumber, Long currentAssetId) {

        if (serialNumber == null || serialNumber.isBlank()) {
            return;
        }

        assetRepository.findBySerialNumber(serialNumber)
                .ifPresent(existingAsset -> {
                    if (!existingAsset.getId().equals(currentAssetId)) {
                        throw new IllegalArgumentException(
                                "Serial number already exists: " + serialNumber
                        );
                    }
                });
    }
}
