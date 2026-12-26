package org.example.peopleflow.repository.impl;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.enums.NotificationType;
import org.example.peopleflow.repository.NotificationRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class NotificationRepositoryImp implements NotificationRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Notification save(Notification notification) {
        entityManager.persist(notification);
        return notification;
    }

    @Override
    public List<Notification> findAll() {
        return entityManager
                .createQuery("SELECT n FROM Notification n", Notification.class)
                .getResultList();
    }

    @Override
    public Optional<Notification> findById(Long id) {
        return Optional.ofNullable(
                entityManager.find(Notification.class, id)
        );
    }

    @Override
    public List<Notification> findByUserId(Long userId) {
        return entityManager
                .createQuery(
                        "SELECT n FROM Notification n WHERE n.user.id = :userId ORDER BY n.createdAt DESC",
                        Notification.class
                )
                .setParameter("userId", userId)
                .getResultList();
    }

    @Override
    public List<Notification> findByUserIdAndRead(Long userId, boolean read) {
        return entityManager
                .createQuery(
                        "SELECT n FROM Notification n WHERE n.user.id = :userId AND n.read = :read ORDER BY n.createdAt DESC",
                        Notification.class
                )
                .setParameter("userId", userId)
                .setParameter("read", read)
                .getResultList();
    }

    @Override
    public List<Notification> findByType(String type) {
        return entityManager
                .createQuery(
                        "SELECT n FROM Notification n WHERE n.type = :type",
                        Notification.class
                )
                .setParameter("type", NotificationType.valueOf(type))
                .getResultList();
    }

    @Override
    public List<Notification> findByUserIdAndType(Long userId, String type) {
        return entityManager
                .createQuery(
                        "SELECT n FROM Notification n WHERE n.user.id = :userId AND n.type = :type",
                        Notification.class
                )
                .setParameter("userId", userId)
                .setParameter("type", NotificationType.valueOf(type))
                .getResultList();
    }

    @Override
    public List<Notification> findUnreadByUserId(Long userId) {
        return findByUserIdAndRead(userId, false);
    }

    @Override
    public Notification update(Notification notification) {
        return entityManager.merge(notification);
    }

    @Override
    public void markAsRead(Long id) {
        entityManager
                .createQuery(
                        "UPDATE Notification n SET n.read = true, n.readAt = :readAt WHERE n.id = :id"
                )
                .setParameter("readAt", LocalDateTime.now())
                .setParameter("id", id)
                .executeUpdate();
    }

    @Override
    public void markAllAsReadByUserId(Long userId) {
        entityManager
                .createQuery(
                        "UPDATE Notification n SET n.read = true, n.readAt = :readAt " +
                                "WHERE n.user.id = :userId AND n.read = false"
                )
                .setParameter("readAt", LocalDateTime.now())
                .setParameter("userId", userId)
                .executeUpdate();
    }

    @Override
    public void deleteById(Long id) {
        Notification notification = entityManager.find(Notification.class, id);

        if (notification != null) {
            entityManager.remove(notification);
        }
    }

    @Override
    public void delete(Notification notification) {
        entityManager.remove(
                entityManager.contains(notification)
                        ? notification
                        : entityManager.merge(notification)
        );
    }

    @Override
    public void deleteAll() {
        entityManager
                .createQuery("DELETE FROM Notification")
                .executeUpdate();
    }

    @Override
    public boolean existsById(Long id) {
        Long count = entityManager
                .createQuery(
                        "SELECT COUNT(n) FROM Notification n WHERE n.id = :id",
                        Long.class
                )
                .setParameter("id", id)
                .getSingleResult();

        return count > 0;
    }

    @Override
    public long count() {
        return entityManager
                .createQuery("SELECT COUNT(n) FROM Notification n", Long.class)
                .getSingleResult();
    }

    @Override
    public long countUnreadByUserId(Long userId) {
        return entityManager
                .createQuery(
                        "SELECT COUNT(n) FROM Notification n " +
                                "WHERE n.user.id = :userId AND n.read = false",
                        Long.class
                )
                .setParameter("userId", userId)
                .getSingleResult();
    }
}