package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Department;

import java.util.List;
import java.util.Optional;

public interface DepartmentRepository {

    // Create
    Department save(Department department);

    // Read
    List<Department> findAll();

    Optional<Department> findById(Long id);

    Optional<Department> findByName(String name);

    List<Department> findByNameContaining(String name);

    Optional<Department> findByManagerId(Long managerId);

    // Update
    Department update(Department department);

    // Delete
    void deleteById(Long id);

    void delete(Department department);

    void deleteAll();

    // Exists
    boolean existsById(Long id);

    boolean existsByName(String name);

    // Count
    long count();
}