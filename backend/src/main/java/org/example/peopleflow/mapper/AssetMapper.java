package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.entity.Asset;
import org.example.peopleflow.entity.Employee;

public class AssetMapper {

    // Create Request DTO -> Asset Entity
    public static Asset toEntity(
            AssetCreateRequestDto dto,
            Employee employee,
            Employee assignedBy) {

        Asset asset = new Asset();

        asset.setAssetName(dto.getAssetName());
        asset.setAssetType(dto.getAssetType());
        asset.setSerialNumber(dto.getSerialNumber());
        asset.setBrand(dto.getBrand());
        asset.setModel(dto.getModel());
        asset.setPurchaseDate(dto.getPurchaseDate());
        asset.setAssignmentDate(dto.getAssignmentDate());
        asset.setReturnDate(dto.getReturnDate());
        asset.setStatus(dto.getStatus());
        asset.setDescription(dto.getDescription());
        asset.setEmployee(employee);
        asset.setAssignedBy(assignedBy);

        return asset;
    }

    // Update Request DTO -> Existing Asset Entity
    public static void updateEntity(
            AssetUpdateRequestDto dto,
            Asset asset,
            Employee employee,
            Employee assignedBy) {

        asset.setAssetName(dto.getAssetName());
        asset.setAssetType(dto.getAssetType());
        asset.setSerialNumber(dto.getSerialNumber());
        asset.setBrand(dto.getBrand());
        asset.setModel(dto.getModel());
        asset.setPurchaseDate(dto.getPurchaseDate());
        asset.setAssignmentDate(dto.getAssignmentDate());
        asset.setReturnDate(dto.getReturnDate());
        asset.setStatus(dto.getStatus());
        asset.setDescription(dto.getDescription());
        asset.setEmployee(employee);
        asset.setAssignedBy(assignedBy);
    }

    // Asset Entity -> Response DTO
    public static AssetResponseDto toResponseDto(Asset asset) {

        AssetResponseDto dto = new AssetResponseDto();

        dto.setId(asset.getId());
        dto.setAssetName(asset.getAssetName());
        dto.setAssetType(asset.getAssetType());
        dto.setSerialNumber(asset.getSerialNumber());
        dto.setBrand(asset.getBrand());
        dto.setModel(asset.getModel());
        dto.setPurchaseDate(asset.getPurchaseDate());
        dto.setAssignmentDate(asset.getAssignmentDate());
        dto.setReturnDate(asset.getReturnDate());
        dto.setStatus(asset.getStatus());
        dto.setDescription(asset.getDescription());

        if (asset.getEmployee() != null) {
            dto.setEmployeeId(asset.getEmployee().getId());
            dto.setEmployeeName(
                    asset.getEmployee().getFirstName()
                            + " "
                            + asset.getEmployee().getLastName()
            );
        }

        if (asset.getAssignedBy() != null) {
            dto.setAssignedById(asset.getAssignedBy().getId());
            dto.setAssignedByName(
                    asset.getAssignedBy().getFirstName()
                            + " "
                            + asset.getAssignedBy().getLastName()
            );
        }

        dto.setCreatedAt(asset.getCreatedAt());
        dto.setUpdatedAt(asset.getUpdatedAt());

        return dto;
    }
}
