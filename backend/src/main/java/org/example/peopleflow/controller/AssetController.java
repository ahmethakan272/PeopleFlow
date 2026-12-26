
package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.service.AssetService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/assets")
public class AssetController {

    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    // CREATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PostMapping
    public ResponseEntity<AssetResponseDto> createAsset(
            @Valid @RequestBody AssetCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(assetService.createAsset(dto));
    }

    // GET ALL
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping
    public ResponseEntity<List<AssetResponseDto>> getAllAssets() {
        return ResponseEntity.ok(assetService.getAllAssets());
    }

    // GET BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/{id}")
    public ResponseEntity<AssetResponseDto> getAssetById(
            @PathVariable Long id) {

        return ResponseEntity.ok(assetService.getAssetById(id));
    }

    // GET BY SERIAL NUMBER
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/serial/{serialNumber}")
    public ResponseEntity<AssetResponseDto> getAssetBySerialNumber(
            @PathVariable String serialNumber) {

        return ResponseEntity.ok(
                assetService.getAssetBySerialNumber(serialNumber)
        );
    }

    // SEARCH BY ASSET NAME
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/search")
    public ResponseEntity<List<AssetResponseDto>> searchByAssetName(
            @RequestParam String assetName) {

        return ResponseEntity.ok(
                assetService.searchByAssetName(assetName)
        );
    }

    // GET BY EMPLOYEE ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<AssetResponseDto>> getAssetsByEmployeeId(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                assetService.getAssetsByEmployeeId(employeeId)
        );
    }

    // GET BY ASSIGNED BY ID
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @GetMapping("/assigned-by/{assignedById}")
    public ResponseEntity<List<AssetResponseDto>> getAssetsByAssignedById(
            @PathVariable Long assignedById) {

        return ResponseEntity.ok(
                assetService.getAssetsByAssignedById(assignedById)
        );
    }

    // UPDATE
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @PutMapping("/{id}")
    public ResponseEntity<AssetResponseDto> updateAsset(
            @PathVariable Long id,
            @Valid @RequestBody AssetUpdateRequestDto dto) {

        return ResponseEntity.ok(
                assetService.updateAsset(id, dto)
        );
    }

    // DELETE
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAsset(
            @PathVariable Long id) {

        assetService.deleteAsset(id);
        return ResponseEntity.noContent().build();
    }

    // EXISTS
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/{id}/exists")
    public ResponseEntity<Boolean> existsById(
            @PathVariable Long id) {

        return ResponseEntity.ok(assetService.existsById(id));
    }

    // COUNT
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    @GetMapping("/count")
    public ResponseEntity<Long> countAssets() {
        return ResponseEntity.ok(assetService.countAssets());
    }
}
