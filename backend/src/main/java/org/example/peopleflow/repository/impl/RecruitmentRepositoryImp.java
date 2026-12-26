package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.Recruitment;
import org.example.peopleflow.enums.RecruitmentStatus;
import org.example.peopleflow.repository.RecruitmentRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class RecruitmentRepositoryImp implements RecruitmentRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Recruitment save(Recruitment recruitment) {
        entityManager.persist(recruitment);
        return recruitment;
    }

    @Override
    public List<Recruitment> findAll() {
        return entityManager
                .createQuery("SELECT r FROM Recruitment r", Recruitment.class)
                .getResultList();
    }

    @Override
    public Optional<Recruitment> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Recruitment.class, id)
        );
    }

    @Override
    public List<Recruitment> findByEmail(String email) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE LOWER(r.email) = LOWER(:email)",
                        Recruitment.class
                )
                .setParameter("email", email)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByCandidateFirstNameContaining(String firstName) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE LOWER(r.candidateFirstName) LIKE LOWER(:firstName)",
                        Recruitment.class
                )
                .setParameter("firstName", "%" + firstName + "%")
                .getResultList();
    }

    @Override
    public List<Recruitment> findByCandidateLastNameContaining(String lastName) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE LOWER(r.candidateLastName) LIKE LOWER(:lastName)",
                        Recruitment.class
                )
                .setParameter("lastName", "%" + lastName + "%")
                .getResultList();
    }

    @Override
    public List<Recruitment> findByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.status = :status",
                        Recruitment.class
                )
                .setParameter("status", RecruitmentStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public List<Recruitment> findByPositionId(Long positionId) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.position.id = :positionId",
                        Recruitment.class
                )
                .setParameter("positionId", positionId)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByReviewerId(Long reviewerId) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.reviewer.id = :reviewerId",
                        Recruitment.class
                )
                .setParameter("reviewerId", reviewerId)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByApplicationDate(LocalDate applicationDate) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.applicationDate = :applicationDate",
                        Recruitment.class
                )
                .setParameter("applicationDate", applicationDate)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByApplicationDateBetween(
            LocalDate startDate,
            LocalDate endDate
    ) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.applicationDate BETWEEN :startDate AND :endDate",
                        Recruitment.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByInterviewDate(LocalDate interviewDate) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r WHERE r.interviewDate = :interviewDate",
                        Recruitment.class
                )
                .setParameter("interviewDate", interviewDate)
                .getResultList();
    }

    @Override
    public List<Recruitment> findByStatusAndPositionId(
            String status,
            Long positionId
    ) {
        return entityManager
                .createQuery(
                        "SELECT r FROM Recruitment r " +
                                "WHERE r.status = :status AND r.position.id = :positionId",
                        Recruitment.class
                )
                .setParameter("status", RecruitmentStatus.valueOf(status))
                .setParameter("positionId", positionId)
                .getResultList();
    }

    @Override
    public Recruitment update(Recruitment recruitment) {
        return entityManager.merge(recruitment);
    }

    @Override
    public void deleteById(Long id) {
        Recruitment recruitment = entityManager.find(Recruitment.class, id);

        if (recruitment != null) {
            entityManager.remove(recruitment);
        }
    }

    @Override
    public void delete(Recruitment recruitment) {
        entityManager.remove(
                entityManager.contains(recruitment)
                        ? recruitment
                        : entityManager.merge(recruitment)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM Recruitment")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(r) FROM Recruitment r WHERE r.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public boolean existsByEmail(String email) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(r) FROM Recruitment r WHERE LOWER(r.email) = LOWER(:email)",
                        Long.class
                )
                .setParameter("email", email)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(r) FROM Recruitment r", Long.class)
                .getSingleResult();
    }

    @Override
    public long countByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(r) FROM Recruitment r WHERE r.status = :status",
                        Long.class
                )
                .setParameter("status", RecruitmentStatus.valueOf(status))
                .getSingleResult();
    }
}