
package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Asset;
import org.example.peopleflow.repository.AssetRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class AssetRepositoryImp implements AssetRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Asset save(Asset asset) {
        entityManager.persist(asset);
        return asset;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Asset> findAll() {
        return entityManager
                .createQuery("SELECT a FROM Asset a", Asset.class)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Asset> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Asset.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Asset> findBySerialNumber(String serialNumber) {
        List<Asset> results = entityManager
                .createQuery(
                        "SELECT a FROM Asset a WHERE a.serialNumber = :serialNumber",
                        Asset.class
                )
                .setParameter("serialNumber", serialNumber)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Asset> findByAssetNameContaining(String assetName) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Asset a WHERE LOWER(a.assetName) LIKE LOWER(:assetName)",
                        Asset.class
                )
                .setParameter("assetName", "%" + assetName + "%")
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Asset> findByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Asset a WHERE a.employee.id = :employeeId",
                        Asset.class
                )
                .setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Asset> findByAssignedById(Long assignedById) {
        return entityManager
                .createQuery(
                        "SELECT a FROM Asset a WHERE a.assignedBy.id = :assignedById",
                        Asset.class
                )
                .setParameter("assignedById", assignedById)
                .getResultList();
    }

    @Override
    public Asset update(Asset asset) {
        return entityManager.merge(asset);
    }

    @Override
    public void deleteById(Long id) {
        Asset asset = entityManager.find(Asset.class, id);

        if (asset != null) {
            entityManager.remove(asset);
        }
    }

    @Override
    public void delete(Asset asset) {
        Asset managedAsset = entityManager.contains(asset)
                ? asset
                : entityManager.merge(asset);

        entityManager.remove(managedAsset);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery("DELETE FROM Asset a")
                .executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(Asset.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsBySerialNumber(String serialNumber) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(a) FROM Asset a WHERE a.serialNumber = :serialNumber",
                        Long.class
                )
                .setParameter("serialNumber", serialNumber)
                .getSingleResult();

        return count > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(a) FROM Asset a", Long.class)
                .getSingleResult();
    }
}
