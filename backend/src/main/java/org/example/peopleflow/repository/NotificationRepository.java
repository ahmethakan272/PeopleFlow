package org.example.peopleflow.repository;

import org.example.peopleflow.entity.Notification;

import java.util.List;
import java.util.Optional;

public interface NotificationRepository {

    Notification save(Notification notification);

    List<Notification> findAll();

    Optional<Notification> findById(Long id);

    List<Notification> findByUserId(Long userId);

    List<Notification> findByUserIdAndRead(Long userId, boolean read);

    List<Notification> findByType(String type);

    List<Notification> findByUserIdAndType(Long userId, String type);

    List<Notification> findUnreadByUserId(Long userId);

    Notification update(Notification notification);

    void markAsRead(Long id);

    void markAllAsReadByUserId(Long userId);

    void deleteById(Long id);

    void delete(Notification notification);

    void deleteAll();

    boolean existsById(Long id);

    long count();

    long countUnreadByUserId(Long userId);
}