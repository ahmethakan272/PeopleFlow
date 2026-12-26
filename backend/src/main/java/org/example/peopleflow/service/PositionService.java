 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import org.example.peopleflow.dto.response.PositionResponseDto;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.mapper.PositionMapper;
import org.example.peopleflow.repository.PositionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class PositionService {

    private final PositionRepository positionRepository;

    public PositionService(PositionRepository positionRepository) {
        this.positionRepository = positionRepository;
    }

    // Create
    public PositionResponseDto createPosition(PositionCreateRequestDto dto) {

        if (positionRepository.existsByTitle(dto.getTitle())) {
            throw new IllegalArgumentException(
                    "Position title already exists: " + dto.getTitle()
            );
        }

        Position position = PositionMapper.toEntity(dto);

        return PositionMapper.toResponseDto(
                positionRepository.save(position)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<PositionResponseDto> getAllPositions() {
        return positionRepository.findAll()
                .stream()
                .map(PositionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public PositionResponseDto getPositionById(Long id) {
        return PositionMapper.toResponseDto(findPosition(id));
    }

    // Get By Title
    @Transactional(readOnly = true)
    public PositionResponseDto getPositionByTitle(String title) {
        Position position = positionRepository.findByTitle(title)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Position not found with title: " + title
                ));

        return PositionMapper.toResponseDto(position);
    }

    // Search By Title
    @Transactional(readOnly = true)
    public List<PositionResponseDto> searchByTitle(String title) {
        return positionRepository.findByTitleContaining(title)
                .stream()
                .map(PositionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Active Status
    @Transactional(readOnly = true)
    public List<PositionResponseDto> getPositionsByActive(boolean active) {
        return positionRepository.findByActive(active)
                .stream()
                .map(PositionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get All Active Positions
    @Transactional(readOnly = true)
    public List<PositionResponseDto> getAllActivePositions() {
        return positionRepository.findAllActive()
                .stream()
                .map(PositionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public PositionResponseDto updatePosition(
            Long id,
            PositionUpdateRequestDto dto) {

        Position position = findPosition(id);

        positionRepository.findByTitle(dto.getTitle())
                .ifPresent(existingPosition -> {
                    if (!existingPosition.getId().equals(id)) {
                        throw new IllegalArgumentException(
                                "Position title already exists: " + dto.getTitle()
                        );
                    }
                });

        PositionMapper.updateEntity(dto, position);

        return PositionMapper.toResponseDto(
                positionRepository.update(position)
        );
    }

    // Delete By ID
    public void deletePosition(Long id) {
        findPosition(id);
        positionRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllPositions() {
        positionRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return positionRepository.existsById(id);
    }

    // Exists By Title
    @Transactional(readOnly = true)
    public boolean existsByTitle(String title) {
        return positionRepository.existsByTitle(title);
    }

    // Count All
    @Transactional(readOnly = true)
    public long countPositions() {
        return positionRepository.count();
    }

    // Count By Active Status
    @Transactional(readOnly = true)
    public long countPositionsByActive(boolean active) {
        return positionRepository.countByActive(active);
    }

    // Count Employees By Position ID
    @Transactional(readOnly = true)
    public long countEmployeesByPositionId(Long positionId) {
        findPosition(positionId);
        return positionRepository.countEmployeesByPositionId(positionId);
    }

    // Helper: Find Position
    private Position findPosition(Long id) {
        return positionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Position not found with ID: " + id
                ));
    }
}
