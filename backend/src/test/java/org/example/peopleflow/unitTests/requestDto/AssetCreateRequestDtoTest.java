package org.example.peopleflow.unitTests.requestDto;

import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.enums.AssetStatus;
import org.example.peopleflow.enums.AssetType;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AssetCreateRequestDtoTest {

    // validator.validate(dto) validasyon hatası yoksa true doner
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
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAssetName() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetType(AssetType.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }


    @Test
    void shouldRejectAssetNameLongerThan100Characters() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("A".repeat(101));
        dto.setAssetType(AssetType.values()[0]);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Asset type validation
    @Test
    void shouldAcceptValidAssetType() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectNullAssetType() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Serial number validation
    @Test
    void shouldAcceptValidSerialNumber() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("SN12345");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongSerialNumber() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setSerialNumber("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Brand validation
    @Test
    void shouldAcceptValidBrand() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setBrand("Dell");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongBrand() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setBrand("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Model validation
    @Test
    void shouldAcceptValidModel() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setModel("Latitude");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongModel() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setModel("A".repeat(101));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Description validation
    @Test
    void shouldAcceptValidDescription() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setDescription("Company laptop");

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectLongDescription() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setDescription("A".repeat(501));

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Employee ID validation
    @Test
    void shouldAcceptValidEmployeeId() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setEmployeeId(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidEmployeeId() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setEmployeeId(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Assigned by ID validation
    @Test
    void shouldAcceptValidAssignedById() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setAssignedById(1L);

        assertTrue(validator.validate(dto).isEmpty());
    }

    @Test
    void shouldRejectInvalidAssignedById() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.values()[0]);
        dto.setAssignedById(0L);

        assertFalse(validator.validate(dto).isEmpty());
    }

    // Default status
    @Test
    void shouldSetDefaultStatusToAvailable() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();

        assertEquals(AssetStatus.AVAILABLE, dto.getStatus());
    }
}