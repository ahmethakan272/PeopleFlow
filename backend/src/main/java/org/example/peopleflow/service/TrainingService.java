 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.TrainingCreateRequestDto;
import org.example.peopleflow.dto.request.TrainingUpdateRequestDto;
import org.example.peopleflow.dto.response.TrainingResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Training;
import org.example.peopleflow.mapper.TrainingMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.TrainingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TrainingService {

    private final TrainingRepository trainingRepository;
    private final EmployeeRepository employeeRepository;

    public TrainingService(
            TrainingRepository trainingRepository,
            EmployeeRepository employeeRepository) {
        this.trainingRepository = trainingRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public TrainingResponseDto createTraining(TrainingCreateRequestDto dto) {

        Employee employee = findEmployee(dto.getEmployeeId());

        Training training = TrainingMapper.toEntity(dto, employee);

        return TrainingMapper.toResponseDto(
                trainingRepository.save(training)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getAllTrainings() {
        return trainingRepository.findAll()
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public TrainingResponseDto getTrainingById(Long id) {
        return TrainingMapper.toResponseDto(findTraining(id));
    }

    // Search By Title
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> searchByTitle(String title) {
        return trainingRepository.findByTitleContaining(title)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByEmployeeId(
            Long employeeId) {

        return trainingRepository.findByEmployeeId(employeeId)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Status
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByStatus(String status) {
        return trainingRepository.findByStatus(status)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Provider
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByProvider(String provider) {
        return trainingRepository.findByProvider(provider)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Instructor
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByInstructor(
            String instructor) {

        return trainingRepository.findByInstructor(instructor)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Start Date
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByStartDate(
            LocalDate startDate) {

        return trainingRepository.findByStartDate(startDate)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Start Date Between
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByStartDateBetween(
            LocalDate startDate,
            LocalDate endDate) {

        validateDateRange(startDate, endDate);

        return trainingRepository
                .findByStartDateBetween(startDate, endDate)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Employee ID And Status
    @Transactional(readOnly = true)
    public List<TrainingResponseDto> getTrainingsByEmployeeIdAndStatus(
            Long employeeId,
            String status) {

        return trainingRepository
                .findByEmployeeIdAndStatus(employeeId, status)
                .stream()
                .map(TrainingMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public TrainingResponseDto updateTraining(
            Long id,
            TrainingUpdateRequestDto dto) {

        Training training = findTraining(id);
        Employee employee = findEmployee(dto.getEmployeeId());

        TrainingMapper.updateEntity(dto, training, employee);

        return TrainingMapper.toResponseDto(
                trainingRepository.update(training)
        );
    }

    // Delete By ID
    public void deleteTraining(Long id) {
        findTraining(id);
        trainingRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllTrainings() {
        trainingRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return trainingRepository.existsById(id);
    }

    // Count All
    @Transactional(readOnly = true)
    public long countTrainings() {
        return trainingRepository.count();
    }

    // Count By Employee ID
    @Transactional(readOnly = true)
    public long countTrainingsByEmployeeId(Long employeeId) {
        return trainingRepository.countByEmployeeId(employeeId);
    }

    // Count By Status
    @Transactional(readOnly = true)
    public long countTrainingsByStatus(String status) {
        return trainingRepository.countByStatus(status);
    }

    // Helper: Find Training
    private Training findTraining(Long id) {
        return trainingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Training not found with ID: " + id
                ));
    }

    // Helper: Find Employee
    private Employee findEmployee(Long employeeId) {
        return employeeRepository.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Employee not found with ID: " + employeeId
                ));
    }

    // Helper: Validate Date Range
    private void validateDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException(
                    "Start date and end date cannot be null."
            );
        }

        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException(
                    "End date cannot be before start date."
            );
        }
    }
}
