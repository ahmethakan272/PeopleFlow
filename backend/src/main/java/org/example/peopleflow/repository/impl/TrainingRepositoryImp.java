package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.Training;
import org.example.peopleflow.enums.TrainingStatus;
import org.example.peopleflow.repository.TrainingRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class TrainingRepositoryImp implements TrainingRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Training save(Training training) {
        entityManager.persist(training);
        return training;
    }

    @Override
    public List<Training> findAll() {
        return entityManager
                .createQuery("SELECT t FROM Training t", Training.class)
                .getResultList();
    }

    @Override
    public Optional<Training> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Training.class, id)
        );
    }

    @Override
    public List<Training> findByTitleContaining(String title) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE LOWER(t.title) LIKE LOWER(:title)",
                        Training.class
                )
                .setParameter("title", "%" + title + "%")
                .getResultList();
    }

    @Override
    public List<Training> findByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE t.employee.id = :employeeId",
                        Training.class
                )
                .setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    public List<Training> findByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE t.status = :status",
                        Training.class
                )
                .setParameter("status", TrainingStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public List<Training> findByProvider(String provider) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE LOWER(t.provider) = LOWER(:provider)",
                        Training.class
                )
                .setParameter("provider", provider)
                .getResultList();
    }

    @Override
    public List<Training> findByInstructor(String instructor) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE LOWER(t.instructor) = LOWER(:instructor)",
                        Training.class
                )
                .setParameter("instructor", instructor)
                .getResultList();
    }

    @Override
    public List<Training> findByStartDate(LocalDate startDate) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t WHERE t.startDate = :startDate",
                        Training.class
                )
                .setParameter("startDate", startDate)
                .getResultList();
    }

    @Override
    public List<Training> findByStartDateBetween(
            LocalDate startDate,
            LocalDate endDate
    ) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t " +
                                "WHERE t.startDate BETWEEN :startDate AND :endDate",
                        Training.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    public List<Training> findByEmployeeIdAndStatus(
            Long employeeId,
            String status
    ) {
        return entityManager
                .createQuery(
                        "SELECT t FROM Training t " +
                                "WHERE t.employee.id = :employeeId AND t.status = :status",
                        Training.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("status", TrainingStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public Training update(Training training) {
        return entityManager.merge(training);
    }

    @Override
    public void deleteById(Long id) {
        Training training = entityManager.find(Training.class, id);

        if (training != null) {
            entityManager.remove(training);
        }
    }

    @Override
    public void delete(Training training) {
        entityManager.remove(
                entityManager.contains(training)
                        ? training
                        : entityManager.merge(training)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM Training")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM Training t WHERE t.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(t) FROM Training t", Long.class)
                .getSingleResult();
    }

    @Override
    public long countByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM Training t WHERE t.employee.id = :employeeId",
                        Long.class
                )
                .setParameter("employeeId", employeeId)
                .getSingleResult();
    }

    @Override
    public long countByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM Training t WHERE t.status = :status",
                        Long.class
                )
                .setParameter("status", TrainingStatus.valueOf(status))
                .getSingleResult();
    }
}