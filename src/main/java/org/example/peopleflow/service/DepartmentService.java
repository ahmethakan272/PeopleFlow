package org.example.peopleflow.service;

import org.example.peopleflow.entity.Department;
import org.example.peopleflow.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    public Department createDepartment(Department department) {
        return departmentRepository.save(department);
    }

    @Transactional(readOnly = true)
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Department> getDepartmentById(Long id) {
        return departmentRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Department> getDepartmentByName(String name) {
        return departmentRepository.findByName(name);
    }

    @Transactional(readOnly = true)
    public List<Department> getDepartmentsByName(String name) {
        return departmentRepository.findByNameContaining(name);
    }

    @Transactional(readOnly = true)
    public Optional<Department> getDepartmentByManagerId(Long managerId) {
        return departmentRepository.findByManagerId(managerId);
    }

    public Department updateDepartment(Department department) {
        return departmentRepository.update(department);
    }

    public void deleteDepartmentById(Long id) {
        departmentRepository.deleteById(id);
    }

    public void deleteDepartment(Department department) {
        departmentRepository.delete(department);
    }

    public void deleteAllDepartments() {
        departmentRepository.deleteAll();
    }

    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return departmentRepository.existsById(id);
    }

    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return departmentRepository.existsByName(name);
    }

    @Transactional(readOnly = true)
    public long getDepartmentCount() {
        return departmentRepository.count();
    }
}
