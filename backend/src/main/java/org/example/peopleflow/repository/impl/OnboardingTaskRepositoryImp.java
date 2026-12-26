package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.OnboardingTask;
import org.example.peopleflow.enums.OnboardingTaskStatus;
import org.example.peopleflow.enums.OnboardingTaskType;
import org.example.peopleflow.repository.OnboardingTaskRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class OnboardingTaskRepositoryImp implements OnboardingTaskRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public OnboardingTask save(OnboardingTask task) {
        entityManager.persist(task);
        return task;
    }

    @Override
    public List<OnboardingTask> findAll() {
        return entityManager
                .createQuery("SELECT t FROM OnboardingTask t", OnboardingTask.class)
                .getResultList();
    }

    @Override
    public Optional<OnboardingTask> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(OnboardingTask.class, id)
        );
    }

    @Override
    public List<OnboardingTask> findByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t WHERE t.employee.id = :employeeId",
                        OnboardingTask.class
                )
                .setParameter("employeeId", employeeId)
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByAssignedById(Long assignedById) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t WHERE t.assignedBy.id = :assignedById",
                        OnboardingTask.class
                )
                .setParameter("assignedById", assignedById)
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByStatus(String status) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t WHERE t.status = :status",
                        OnboardingTask.class
                )
                .setParameter("status", OnboardingTaskStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByType(String type) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t WHERE t.type = :type",
                        OnboardingTask.class
                )
                .setParameter("type", OnboardingTaskType.valueOf(type))
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByEmployeeIdAndStatus(
            Long employeeId,
            String status
    ) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t " +
                                "WHERE t.employee.id = :employeeId AND t.status = :status",
                        OnboardingTask.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("status", OnboardingTaskStatus.valueOf(status))
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByDueDate(LocalDate dueDate) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t WHERE t.dueDate = :dueDate",
                        OnboardingTask.class
                )
                .setParameter("dueDate", dueDate)
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByDueDateBetween(
            LocalDate startDate,
            LocalDate endDate
    ) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t " +
                                "WHERE t.dueDate BETWEEN :startDate AND :endDate",
                        OnboardingTask.class
                )
                .setParameter("startDate", startDate)
                .setParameter("endDate", endDate)
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findOverdueTasks(LocalDate date) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t " +
                                "WHERE t.dueDate < :date " +
                                "AND t.status <> :completedStatus",
                        OnboardingTask.class
                )
                .setParameter("date", date)
                .setParameter("completedStatus", OnboardingTaskStatus.COMPLETED)
                .getResultList();
    }

    @Override
    public List<OnboardingTask> findByEmployeeIdAndType(
            Long employeeId,
            String type
    ) {
        return entityManager
                .createQuery(
                        "SELECT t FROM OnboardingTask t " +
                                "WHERE t.employee.id = :employeeId AND t.type = :type",
                        OnboardingTask.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("type", OnboardingTaskType.valueOf(type))
                .getResultList();
    }

    @Override
    public OnboardingTask update(OnboardingTask task) {
        return entityManager.merge(task);
    }

    @Override
    public void deleteById(Long id) {
        OnboardingTask task = entityManager.find(OnboardingTask.class, id);

        if (task != null) {
            entityManager.remove(task);
        }
    }

    @Override
    public void delete(OnboardingTask task) {
        entityManager.remove(
                entityManager.contains(task)
                        ? task
                        : entityManager.merge(task)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM OnboardingTask")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM OnboardingTask t WHERE t.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(t) FROM OnboardingTask t", Long.class)
                .getSingleResult();
    }

    @Override
    public long countByEmployeeId(Long employeeId) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM OnboardingTask t WHERE t.employee.id = :employeeId",
                        Long.class
                )
                .setParameter("employeeId", employeeId)
                .getSingleResult();
    }

    @Override
    public long countByEmployeeIdAndStatus(Long employeeId, String status) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(t) FROM OnboardingTask t " +
                                "WHERE t.employee.id = :employeeId AND t.status = :status",
                        Long.class
                )
                .setParameter("employeeId", employeeId)
                .setParameter("status", OnboardingTaskStatus.valueOf(status))
                .getSingleResult();
    }
}