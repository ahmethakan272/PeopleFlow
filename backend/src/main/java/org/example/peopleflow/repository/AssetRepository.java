package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Asset;

import java.util.List;
import java.util.Optional;

public interface AssetRepository {

    Asset save(Asset asset);

    List<Asset> findAll();

    Optional<Asset> findById(Long id);

    Optional<Asset> findBySerialNumber(String serialNumber);

    List<Asset> findByAssetNameContaining(String assetName);

    List<Asset> findByEmployeeId(Long employeeId);

    List<Asset> findByAssignedById(Long assignedById);

    Asset update(Asset asset);

    void deleteById(Long id);

    void delete(Asset asset);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsBySerialNumber(String serialNumber);

    long count();
}
