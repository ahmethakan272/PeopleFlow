package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Department;
import org.example.peopleflow.repository.DepartmentRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class DepartmentRepositoryImp implements DepartmentRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Department save(Department department) {
        entityManager.persist(department);
        return department;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Department> findAll() {
        return entityManager
                .createQuery("SELECT d FROM Department d", Department.class)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Department> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Department.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Department> findByName(String name) {
        List<Department> results = entityManager
                .createQuery(
                        "SELECT d FROM Department d WHERE d.name = :name",
                        Department.class
                )
                .setParameter("name", name)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Department> findByNameContaining(String name) {
        return entityManager
                .createQuery(
                        "SELECT d FROM Department d WHERE LOWER(d.name) LIKE LOWER(:name)",
                        Department.class
                )
                .setParameter("name", "%" + name + "%")
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Department> findByManagerId(Long managerId) {
        List<Department> results = entityManager
                .createQuery(
                        "SELECT d FROM Department d WHERE d.manager.id = :managerId",
                        Department.class
                )
                .setParameter("managerId", managerId)
                .getResultList();

        return results.stream().findFirst();
    }

    @Override
    public Department update(Department department) {
        return entityManager.merge(department);
    }

    @Override
    public void deleteById(Long id) {
        Department department = entityManager.find(Department.class, id);

        if (department != null) {
            entityManager.remove(department);
        }
    }

    @Override
    public void delete(Department department) {
        Department managedDepartment = entityManager.contains(department)
                ? department
                : entityManager.merge(department);

        entityManager.remove(managedDepartment);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery("DELETE FROM Department d")
                .executeUpdate();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(Department.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(d) FROM Department d WHERE d.name = :name",
                        Long.class
                )
                .setParameter("name", name)
                .getSingleResult();

        return count > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(d) FROM Department d", Long.class)
                .getSingleResult();
    }
}