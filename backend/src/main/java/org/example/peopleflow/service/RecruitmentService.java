 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.dto.response.RecruitmentResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.Recruitment;
import org.example.peopleflow.mapper.RecruitmentMapper;
import org.example.peopleflow.repository.EmployeeRepository;
import org.example.peopleflow.repository.PositionRepository;
import org.example.peopleflow.repository.RecruitmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class RecruitmentService {

    private final RecruitmentRepository recruitmentRepository;
    private final PositionRepository positionRepository;
    private final EmployeeRepository employeeRepository;

    public RecruitmentService(
            RecruitmentRepository recruitmentRepository,
            PositionRepository positionRepository,
            EmployeeRepository employeeRepository) {
        this.recruitmentRepository = recruitmentRepository;
        this.positionRepository = positionRepository;
        this.employeeRepository = employeeRepository;
    }

    // Create
    public RecruitmentResponseDto createRecruitment(
            RecruitmentCreateRequestDto dto) {

        if (recruitmentRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException(
                    "Recruitment with this email already exists: " + dto.getEmail()
            );
        }

        Position position = findPosition(dto.getPositionId());
        Employee reviewer = findEmployeeIfPresent(dto.getReviewerId());

        Recruitment recruitment =
                RecruitmentMapper.toEntity(dto, position, reviewer);

        return RecruitmentMapper.toResponseDto(
                recruitmentRepository.save(recruitment)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getAllRecruitments() {
        return recruitmentRepository.findAll()
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public RecruitmentResponseDto getRecruitmentById(Long id) {
        return RecruitmentMapper.toResponseDto(findRecruitment(id));
    }

    // Get By Email
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByEmail(String email) {
        return recruitmentRepository.findByEmail(email)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Search By Candidate First Name
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> searchByCandidateFirstName(
            String firstName) {

        return recruitmentRepository
                .findByCandidateFirstNameContaining(firstName)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Search By Candidate Last Name
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> searchByCandidateLastName(
            String lastName) {

        return recruitmentRepository
                .findByCandidateLastNameContaining(lastName)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Status
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByStatus(String status) {
        return recruitmentRepository.findByStatus(status)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Position ID
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByPositionId(
            Long positionId) {

        return recruitmentRepository.findByPositionId(positionId)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Reviewer ID
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByReviewerId(
            Long reviewerId) {

        return recruitmentRepository.findByReviewerId(reviewerId)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Application Date
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByApplicationDate(
            LocalDate applicationDate) {

        return recruitmentRepository.findByApplicationDate(applicationDate)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Application Date Between
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByApplicationDateBetween(
            LocalDate startDate,
            LocalDate endDate) {

        validateDateRange(startDate, endDate);

        return recruitmentRepository
                .findByApplicationDateBetween(startDate, endDate)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Interview Date
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByInterviewDate(
            LocalDate interviewDate) {

        return recruitmentRepository.findByInterviewDate(interviewDate)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Status And Position ID
    @Transactional(readOnly = true)
    public List<RecruitmentResponseDto> getRecruitmentsByStatusAndPositionId(
            String status,
            Long positionId) {

        return recruitmentRepository
                .findByStatusAndPositionId(status, positionId)
                .stream()
                .map(RecruitmentMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public RecruitmentResponseDto updateRecruitment(
            Long id,
            RecruitmentUpdateRequestDto dto) {

        Recruitment recruitment = findRecruitment(id);

        recruitmentRepository.findByEmail(dto.getEmail())
                .stream()
                .filter(existing -> !existing.getId().equals(id))
                .findFirst()
                .ifPresent(existing -> {
                    throw new IllegalArgumentException(
                            "Recruitment with this email already exists: "
                                    + dto.getEmail()
                    );
                });

        Position position = findPosition(dto.getPositionId());
        Employee reviewer = findEmployeeIfPresent(dto.getReviewerId());

        RecruitmentMapper.updateEntity(
                dto,
                recruitment,
                position,
                reviewer
        );

        return RecruitmentMapper.toResponseDto(
                recruitmentRepository.update(recruitment)
        );
    }

    // Delete By ID
    public void deleteRecruitment(Long id) {
        findRecruitment(id);
        recruitmentRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllRecruitments() {
        recruitmentRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return recruitmentRepository.existsById(id);
    }

    // Exists By Email
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return recruitmentRepository.existsByEmail(email);
    }

    // Count All
    @Transactional(readOnly = true)
    public long countRecruitments() {
        return recruitmentRepository.count();
    }

    // Count By Status
    @Transactional(readOnly = true)
    public long countRecruitmentsByStatus(String status) {
        return recruitmentRepository.countByStatus(status);
    }

    // Helper: Find Recruitment
    private Recruitment findRecruitment(Long id) {
        return recruitmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Recruitment not found with ID: " + id
                ));
    }

    // Helper: Find Position
    private Position findPosition(Long positionId) {
        return positionRepository.findById(positionId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Position not found with ID: " + positionId
                ));
    }

    // Helper: Find Employee If Present
    private Employee findEmployeeIfPresent(Long employeeId) {
        if (employeeId == null) {
            return null;
        }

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
