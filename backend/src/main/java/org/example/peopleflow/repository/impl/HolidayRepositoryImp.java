package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.Holiday;
import org.example.peopleflow.repository.HolidayRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class    HolidayRepositoryImp implements HolidayRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Holiday save(Holiday holiday) {
        entityManager.persist(holiday);
        return holiday;
    }

    @Override
    public List<Holiday> findAll() {
        return entityManager
                .createQuery("SELECT h FROM Holiday h", Holiday.class)
                .getResultList();
    }

    @Override
    public Optional<Holiday> findById(Long id) {
        return Optional.ofNullable(entityManager.find(Holiday.class, id));
    }

    @Override
    public List<Holiday> findByNameContaining(String name) {
        return entityManager
                .createQuery(
                        "SELECT h FROM Holiday h WHERE LOWER(h.name) LIKE LOWER(:name)",
                        Holiday.class
                )
                .setParameter("name", "%" + name + "%")
                .getResultList();
    }

    @Override
    public List<Holiday> findByStartDateBetween(
            LocalDate startDate,
            LocalDate endDate
    ) {
        return entityManager
                .createQuery(
                        "SELECT h FROM Holiday h WHERE h.startDate BETWEEN :startDate AND :endDate",
                        Holiday.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    public List<Holiday> findByDateRange(
            LocalDate startDate,
            LocalDate endDate
    ) {
        return entityManager
                .createQuery(
                        "SELECT h FROM Holiday h " +
                                "WHERE h.startDate <= :endDate " +
                                "AND h.endDate >= :startDate",
                        Holiday.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    public List<Holiday> findByOfficialHoliday(boolean officialHoliday) {
        return entityManager
                .createQuery(
                        "SELECT h FROM Holiday h WHERE h.officialHoliday = :officialHoliday",
                        Holiday.class
                )
                .setParameter("officialHoliday", officialHoliday)
                .getResultList();
    }

    @Override
    public List<Holiday> findByActive(boolean active) {
        return entityManager
                .createQuery(
                        "SELECT h FROM Holiday h WHERE h.active = :active",
                        Holiday.class
                )
                .setParameter("active", active)
                .getResultList();
    }

    @Override
    public Holiday update(Holiday holiday) {
        return entityManager.merge(holiday);
    }

    @Override
    public void deleteById(Long id) {
        Holiday holiday = entityManager.find(Holiday.class, id);

        if (holiday != null) {
            entityManager.remove(holiday);
        }
    }

    @Override
    public void delete(Holiday holiday) {
        entityManager.remove(
                entityManager.contains(holiday)
                        ? holiday
                        : entityManager.merge(holiday)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM Holiday")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(h) FROM Holiday h WHERE h.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(h) FROM Holiday h", Long.class)
                .getSingleResult();
    }
}