package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Position;

import java.util.List;
import java.util.Optional;

public interface PositionRepository {

    Position save(Position position);

    List<Position> findAll();

    Optional<Position> findById(Long id);

    Optional<Position> findByTitle(String title);

    List<Position> findByTitleContaining(String title);

    List<Position> findByActive(boolean active);

    List<Position> findAllActive();

    Position update(Position position);

    void deleteById(Long id);

    void delete(Position position);

    void deleteAll();

    boolean existsById(Long id);

    boolean existsByTitle(String title);

    long count();

    long countByActive(boolean active);

    long countEmployeesByPositionId(Long positionId);
}