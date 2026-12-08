package org.example.peopleflow.service;

import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Create

    public Employee createEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Read

    @Transactional(readOnly = true)
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Employee> getEmployeeById(Long id) {
        return employeeRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Employee> getEmployeeByNationalId(String nationalId) {
        return employeeRepository.findByNationalId(nationalId);
    }

    @Transactional(readOnly = true)
    public Optional<Employee> getEmployeeByEmployeeNumber(String employeeNumber) {
        return employeeRepository.findByEmployeeNumber(employeeNumber);
    }

    @Transactional(readOnly = true)
    public Optional<Employee> getEmployeeByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByFirstName(String firstName) {
        return employeeRepository.findByFirstNameContaining(firstName);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByLastName(String lastName) {
        return employeeRepository.findByLastNameContaining(lastName);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByPosition(String position) {
        return employeeRepository.findByPositionContaining(position);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByStatus(String status) {
        return employeeRepository.findByStatus(status);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByDepartmentId(Long departmentId) {
        return employeeRepository.findByDepartmentId(departmentId);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByDepartmentName(String departmentName) {
        return employeeRepository.findByDepartmentName(departmentName);
    }

    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByFullName(String name) {
        return employeeRepository.findByFullNameContaining(name);
    }

    // Update

    public Employee updateEmployee(Employee employee) {
        return employeeRepository.update(employee);
    }

    // Delete

    public void deleteEmployeeById(Long id) {
        employeeRepository.deleteById(id);
    }

    public void deleteEmployee(Employee employee) {
        employeeRepository.delete(employee);
    }

    public void deleteAllEmployees() {
        employeeRepository.deleteAll();
    }

    // Exists

    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return employeeRepository.existsById(id);
    }

    @Transactional(readOnly = true)
    public boolean existsByNationalId(String nationalId) {
        return employeeRepository.existsByNationalId(nationalId);
    }

    @Transactional(readOnly = true)
    public boolean existsByEmployeeNumber(String employeeNumber) {
        return employeeRepository.existsByEmployeeNumber(employeeNumber);
    }

    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return employeeRepository.existsByEmail(email);
    }

    // Count

    @Transactional(readOnly = true)
    public long getEmployeeCount() {
        return employeeRepository.count();
    }
}
