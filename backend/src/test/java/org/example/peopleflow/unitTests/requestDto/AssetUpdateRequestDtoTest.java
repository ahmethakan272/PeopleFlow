package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.enums.AssetType;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AssetUpdateRequestDtoTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        factory.close();
    }

    // Asset name validation
    @Test
    void shouldAcceptValidAssetName() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAssetName() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetType(AssetType.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectEmptyAssetName() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("");
        dto.setAssetType(AssetType.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectAssetNameLongerThan100Characters() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("A".repeat(101));
        dto.setAssetType(AssetType.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Asset type validation
    @Test
    void shouldAcceptValidAssetType() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAssetType() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Serial number validation
    @Test
    void shouldAcceptValidSerialNumber() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN12345");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongSerialNumber() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Brand validation
    @Test
    void shouldAcceptValidBrand() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setBrand("Dell");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongBrand() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setBrand("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Model validation
    @Test
    void shouldAcceptValidModel() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setModel("Latitude");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongModel() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setModel("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Description validation
    @Test
    void shouldAcceptValidDescription() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setDescription("Company laptop");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongDescription() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Employee ID validation
    @Test
    void shouldAcceptValidEmployeeId() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmployeeId() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Assigned by ID validation
    @Test
    void shouldAcceptValidAssignedById() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setAssignedById(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidAssignedById() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setAssignedById(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }
}