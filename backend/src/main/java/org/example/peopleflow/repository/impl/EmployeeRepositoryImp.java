 package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.repository.EmployeeRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class EmployeeRepositoryImp implements EmployeeRepository {

    @PersistenceContext
    private EntityManager entityManager;

    // Create
    @Override
    public Employee save(Employee employee) {
        entityManager.persist(employee);
        return employee;
    }

    // Read
    @Override
    @Transactional(readOnly = true)
    public List<Employee> findAll() {
        return entityManager
                .createQuery("SELECT e FROM Employee e", Employee.class)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Employee.class, id)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByManagerUsername(String username) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e " +
                                "WHERE e.department.id = (" +
                                "SELECT manager.department.id " +
                                "FROM Employee manager " +
                                "WHERE manager.user.username = :username" +
                                ")",
                        Employee.class
                )
                .setParameter("username", username)
                .getResultList();
    }

    // Giriş Yapan kullanıcı bilgisi almak için
    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> findByUserId(Long userId) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.user.id = :userId",
                        Employee.class
                )
                .setParameter("userId", userId)
                .getResultList()
                .stream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> findByNationalId(String nationalId) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.nationalId = :nationalId",
                        Employee.class
                )
                .setParameter("nationalId", nationalId)
                .getResultList()
                .stream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> findByEmployeeNumber(String employeeNumber) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.employeeNumber = :employeeNumber",
                        Employee.class
                )
                .setParameter("employeeNumber", employeeNumber)
                .getResultList()
                .stream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> findByEmail(String email) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.email = :email",
                        Employee.class
                )
                .setParameter("email", email)
                .getResultList()
                .stream()
                .findFirst();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByFirstNameContaining(String firstName) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE LOWER(e.firstName) LIKE LOWER(:name)",
                        Employee.class
                )
                .setParameter("name", "%" + firstName + "%")
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByLastNameContaining(String lastName) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE LOWER(e.lastName) LIKE LOWER(:name)",
                        Employee.class
                )
                .setParameter("name", "%" + lastName + "%")
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByPositionContaining(String position) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE LOWER(e.position.title) LIKE LOWER(:position)",
                        Employee.class
                )
                .setParameter("position", "%" + position + "%")
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByStatus(String status) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.status = :status",
                        Employee.class
                )
                .setParameter("status", org.example.peopleflow.enums.EmployeeStatus.valueOf(status))
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByDepartmentId(Long departmentId) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE e.department.id = :departmentId",
                        Employee.class
                )
                .setParameter("departmentId", departmentId)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByDepartmentName(String departmentName) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE LOWER(e.department.name) = LOWER(:departmentName)",
                        Employee.class
                )
                .setParameter("departmentName", departmentName)
                .getResultList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByFullNameContaining(String name) {
        return entityManager.createQuery(
                        "SELECT e FROM Employee e WHERE " +
                                "LOWER(CONCAT(e.firstName, ' ', e.lastName)) LIKE LOWER(:name)",
                        Employee.class
                )
                .setParameter("name", "%" + name + "%")
                .getResultList();
    }

    // Update
    @Override
    public Employee update(Employee employee) {
        return entityManager.merge(employee);
    }

    // Delete
    @Override
    public void deleteById(Long id) {
        Employee employee = entityManager.find(Employee.class, id);

        if (employee != null) {
            entityManager.remove(employee);
        }
    }

    @Override
    public void delete(Employee employee) {
        Employee managedEmployee = entityManager.contains(employee)
                ? employee
                : entityManager.merge(employee);

        entityManager.remove(managedEmployee);
    }

    @Override
    public void deleteAll() {
        entityManager.createQuery("DELETE FROM Employee e")
                .executeUpdate();
    }

    // Exists
    @Override
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return entityManager.find(Employee.class, id) != null;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByNationalId(String nationalId) {
        return existsByField("nationalId", nationalId);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmployeeNumber(String employeeNumber) {
        return existsByField("employeeNumber", employeeNumber);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return existsByField("email", email);
    }

    private boolean existsByField(String field, String value) {
        Long count = entityManager.createQuery(
                        "SELECT COUNT(e) FROM Employee e WHERE e." + field + " = :value",
                        Long.class
                )
                .setParameter("value", value)
                .getSingleResult();

        return count > 0;
    }

    // Count
    @Override
    @Transactional(readOnly = true)
    public long count() {
        return entityManager.createQuery(
                "SELECT COUNT(e) FROM Employee e",
                Long.class
        ).getSingleResult();
    }
}
