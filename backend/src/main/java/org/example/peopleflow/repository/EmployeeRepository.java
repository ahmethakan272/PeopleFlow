package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Employee;

import java.util.List;
import java.util.Optional;

public interface EmployeeRepository {

    // Create
    Employee save(Employee employee);

    // Read
    List<Employee> findAll();

    // manager bul adına göre
    List<Employee> findByManagerUsername(String username);

    Optional<Employee> findById(Long id);

    // Giriş Yapan kullanıcı için
    Optional<Employee> findByUserId(Long userId);

    Optional<Employee> findByNationalId(String nationalId);

    Optional<Employee> findByEmployeeNumber(String employeeNumber);

    Optional<Employee> findByEmail(String email);

    List<Employee> findByFirstNameContaining(String firstName);

    List<Employee> findByLastNameContaining(String lastName);

    List<Employee> findByPositionContaining(String position);

    List<Employee> findByStatus(String status);

    List<Employee> findByDepartmentId(Long departmentId);

    List<Employee> findByDepartmentName(String departmentName);

    List<Employee> findByFullNameContaining(String name);

    // Update
    Employee update(Employee employee);

    // Delete
    void deleteById(Long id);

    void delete(Employee employee);

    void deleteAll();

    // Exists
    boolean existsById(Long id);

    boolean existsByNationalId(String nationalId);

    boolean existsByEmployeeNumber(String employeeNumber);

    boolean existsByEmail(String email);

    // Count
    long count();
}
