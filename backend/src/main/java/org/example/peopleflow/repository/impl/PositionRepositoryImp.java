package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.repository.PositionRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class PositionRepositoryImp implements PositionRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Position save(Position position) {
        entityManager.persist(position);
        return position;
    }

    @Override
    public List<Position> findAll() {
        return entityManager
                .createQuery("SELECT p FROM Position p", Position.class)
                .getResultList();
    }

    @Override
    public Optional<Position> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Position.class, id)
        );
    }

    @Override
    public Optional<Position> findByTitle(String title) {
        List<Position> positions = entityManager
                .createQuery(
                        "SELECT p FROM Position p WHERE LOWER(p.title) = LOWER(:title)",
                        Position.class
                )
                .setParameter("title", title)
                .getResultList();

        return positions.stream().findFirst();
    }

    @Override
    public List<Position> findByTitleContaining(String title) {
        return entityManager
                .createQuery(
                        "SELECT p FROM Position p WHERE LOWER(p.title) LIKE LOWER(:title)",
                        Position.class
                )
                .setParameter("title", "%" + title + "%")
                .getResultList();
    }

    @Override
    public List<Position> findByActive(boolean active) {
        return entityManager
                .createQuery(
                        "SELECT p FROM Position p WHERE p.active = :active",
                        Position.class
                )
                .setParameter("active", active)
                .getResultList();
    }

    @Override
    public List<Position> findAllActive() {
        return findByActive(true);
    }

    @Override
    public Position update(Position position) {
        return entityManager.merge(position);
    }

    @Override
    public void deleteById(Long id) {
        Position position = entityManager.find(Position.class, id);

        if (position != null) {
            entityManager.remove(position);
        }
    }

    @Override
    public void delete(Position position) {
        entityManager.remove(
                entityManager.contains(position)
                        ? position
                        : entityManager.merge(position)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM Position")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(p) FROM Position p WHERE p.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public boolean existsByTitle(String title) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(p) FROM Position p WHERE LOWER(p.title) = LOWER(:title)",
                        Long.class
                )
                .setParameter("title", title)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(p) FROM Position p", Long.class)
                .getSingleResult();
    }

    @Override
    public long countByActive(boolean active) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(p) FROM Position p WHERE p.active = :active",
                        Long.class
                )
                .setParameter("active", active)
                .getSingleResult();
    }

    @Override
    public long countEmployeesByPositionId(Long positionId) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(e) FROM Employee e WHERE e.position.id = :positionId",
                        Long.class
                )
                .setParameter("positionId", positionId)
                .getSingleResult();
    }
}