package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.AssetStatus;
import org.example.peopleflow.enums.AssetType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class AssetCreateRequestDto {

    @NotBlank(message = "Asset name is required")
    @Size(max = 100, message = "Asset name cannot exceed 100 characters")
    private String assetName;

    @NotNull(message = "Asset type is required")
    private AssetType assetType;

    @Size(max = 100, message = "Serial number cannot exceed 100 characters")
    private String serialNumber;

    @Size(max = 100, message = "Brand cannot exceed 100 characters")
    private String brand;

    @Size(max = 100, message = "Model cannot exceed 100 characters")
    private String model;

    private LocalDate purchaseDate;

    private LocalDate assignmentDate;

    private LocalDate returnDate;

    private AssetStatus status = AssetStatus.AVAILABLE;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    @Positive(message = "Employee ID must be a positive number")
    private Long employeeId;

    @Positive(message = "Assigned by ID must be a positive number")
    private Long assignedById;

    public AssetCreateRequestDto() {
    }

    public AssetCreateRequestDto(
            String assetName,
            AssetType assetType,
            String serialNumber,
            String brand,
            String model,
            LocalDate purchaseDate,
            LocalDate assignmentDate,
            LocalDate returnDate,
            AssetStatus status,
            String description,
            Long employeeId,
            Long assignedById) {

        this.assetName = assetName;
        this.assetType = assetType;
        this.serialNumber = serialNumber;
        this.brand = brand;
        this.model = model;
        this.purchaseDate = purchaseDate;
        this.assignmentDate = assignmentDate;
        this.returnDate = returnDate;
        this.status = status;
        this.description = description;
        this.employeeId = employeeId;
        this.assignedById = assignedById;
    }

    // Getters and Setters

    public String getAssetName() {
        return assetName;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }

    public AssetType getAssetType() {
        return assetType;
    }

    public void setAssetType(AssetType assetType) {
        this.assetType = assetType;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public LocalDate getPurchaseDate() {
        return purchaseDate;
    }

    public void setPurchaseDate(LocalDate purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public LocalDate getAssignmentDate() {
        return assignmentDate;
    }

    public void setAssignmentDate(LocalDate assignmentDate) {
        this.assignmentDate = assignmentDate;
    }

    public LocalDate getReturnDate() {
        return returnDate;
    }

    public void setReturnDate(LocalDate returnDate) {
        this.returnDate = returnDate;
    }

    public AssetStatus getStatus() {
        return status;
    }

    public void setStatus(AssetStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public Long getAssignedById() {
        return assignedById;
    }

    public void setAssignedById(Long assignedById) {
        this.assignedById = assignedById;
    }
}
