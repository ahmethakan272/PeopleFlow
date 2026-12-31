
package org.example.peopleflow.integrationTests.repository;

import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.NotificationType;
import org.example.peopleflow.repository.NotificationRepository;
import org.example.peopleflow.repository.impl.NotificationRepositoryImp;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import(NotificationRepositoryImp.class)
class NotificationRepositoryTest {

    @Autowired
    private NotificationRepository repository;

    @PersistenceContext
    private EntityManager entityManager;

    private User createUser() {
        String unique = UUID.randomUUID().toString().replace("-", "");

        User user = new User(
                "user_" + unique,
                unique + "@test.com",
                "password123"
        );

        entityManager.persist(user);
        return user;
    }

    private Notification createNotification(User user) {
        Notification notification = new Notification();
        notification.setTitle("Test Notification");
        notification.setMessage("Test notification message");
        notification.setType(NotificationType.values()[0]);
        notification.setRead(false);
        notification.setUser(user);

        return notification;
    }

    private Notification saveNotification(User user) {
        return repository.save(createNotification(user));
    }

    @Test
    void save_shouldSaveNotification() {
        User user = createUser();
        Notification notification = createNotification(user);

        Notification saved = repository.save(notification);

        assertNotNull(saved.getId());
        assertEquals("Test Notification", saved.getTitle());
        assertEquals(user.getId(), saved.getUser().getId());
        assertNotNull(saved.getCreatedAt());
    }

    @Test
    void findAll_shouldReturnAllNotifications() {
        User user = createUser();

        saveNotification(user);
        saveNotification(user);

        List<Notification> result = repository.findAll();

        assertEquals(2, result.size());
    }

    @Test
    void findById_shouldReturnNotificationWhenExists() {
        User user = createUser();
        Notification saved = saveNotification(user);

        Optional<Notification> result = repository.findById(saved.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findById_shouldReturnEmptyWhenNotExists() {
        Optional<Notification> result = repository.findById(-1L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByUserId_shouldReturnUsersNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        saveNotification(user);
        saveNotification(user);
        saveNotification(anotherUser);

        List<Notification> result = repository.findByUserId(user.getId());

        assertEquals(2, result.size());
        assertTrue(result.stream()
                .allMatch(n -> n.getUser().getId().equals(user.getId())));
    }

    @Test
    void findByUserId_shouldReturnEmptyWhenUserHasNoNotifications() {
        User user = createUser();

        List<Notification> result = repository.findByUserId(user.getId());

        assertTrue(result.isEmpty());
    }

    @Test
    void findByUserIdAndRead_shouldReturnNotificationsWithReadStatus() {
        User user = createUser();

        Notification unread = saveNotification(user);

        Notification read = createNotification(user);
        read.setRead(true);
        repository.save(read);

        List<Notification> unreadResult =
                repository.findByUserIdAndRead(user.getId(), false);

        List<Notification> readResult =
                repository.findByUserIdAndRead(user.getId(), true);

        assertEquals(1, unreadResult.size());
        assertEquals(unread.getId(), unreadResult.get(0).getId());

        assertEquals(1, readResult.size());
        assertTrue(readResult.get(0).isRead());
    }

    @Test
    void findByUserIdAndRead_shouldReturnEmptyWhenNoMatchingNotification() {
        User user = createUser();

        List<Notification> result =
                repository.findByUserIdAndRead(user.getId(), true);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByType_shouldReturnNotificationsWithGivenType() {
        User user = createUser();

        Notification notification = saveNotification(user);

        Notification another = createNotification(user);
        another.setType(NotificationType.values()[1]);
        repository.save(another);

        List<Notification> result =
                repository.findByType(NotificationType.values()[0].name());

        assertEquals(1, result.size());
        assertEquals(notification.getId(), result.get(0).getId());
    }

    @Test
    void findByType_shouldReturnEmptyWhenNoMatchingType() {
        List<Notification> result =
                repository.findByType(NotificationType.values()[0].name());

        assertTrue(result.isEmpty());
    }

    @Test
    void findByUserIdAndType_shouldReturnMatchingNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        Notification notification = saveNotification(user);
        saveNotification(anotherUser);

        List<Notification> result =
                repository.findByUserIdAndType(
                        user.getId(),
                        NotificationType.values()[0].name()
                );

        assertEquals(1, result.size());
        assertEquals(notification.getId(), result.get(0).getId());
    }

    @Test
    void findByUserIdAndType_shouldReturnEmptyWhenNoMatchExists() {
        User user = createUser();

        List<Notification> result =
                repository.findByUserIdAndType(
                        user.getId(),
                        NotificationType.values()[0].name()
                );

        assertTrue(result.isEmpty());
    }

    @Test
    void findUnreadByUserId_shouldReturnOnlyUnreadNotifications() {
        User user = createUser();

        saveNotification(user);

        Notification read = createNotification(user);
        read.setRead(true);
        repository.save(read);

        List<Notification> result =
                repository.findUnreadByUserId(user.getId());

        assertEquals(1, result.size());
        assertFalse(result.get(0).isRead());
    }

    @Test
    void findUnreadByUserId_shouldReturnEmptyWhenNoUnreadNotifications() {
        User user = createUser();

        Notification notification = createNotification(user);
        notification.setRead(true);
        repository.save(notification);

        List<Notification> result =
                repository.findUnreadByUserId(user.getId());

        assertTrue(result.isEmpty());
    }

    @Test
    void update_shouldUpdateNotification() {
        User user = createUser();
        Notification notification = saveNotification(user);

        notification.setTitle("Updated Notification");
        notification.setMessage("Updated message");

        Notification updated = repository.update(notification);

        assertEquals("Updated Notification", updated.getTitle());
        assertEquals("Updated message", updated.getMessage());
    }

    @Test
    void markAsRead_shouldMarkNotificationAsRead() {
        User user = createUser();
        Notification notification = saveNotification(user);

        assertEquals(1, repository.countUnreadByUserId(user.getId()));

        repository.markAsRead(notification.getId());

        assertEquals(0, repository.countUnreadByUserId(user.getId()));
        assertTrue(repository.findByUserIdAndRead(user.getId(), false).isEmpty());
    }

    @Test
    void markAllAsReadByUserId_shouldMarkAllUsersUnreadNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        saveNotification(user);
        saveNotification(user);
        saveNotification(anotherUser);

        repository.markAllAsReadByUserId(user.getId());

        assertEquals(0, repository.countUnreadByUserId(user.getId()));
        assertEquals(1, repository.countUnreadByUserId(anotherUser.getId()));
    }

    @Test
    void deleteById_shouldDeleteNotification() {
        User user = createUser();
        Notification notification = saveNotification(user);

        repository.deleteById(notification.getId());

        assertFalse(repository.existsById(notification.getId()));
    }

    @Test
    void deleteById_shouldNotFailWhenNotificationDoesNotExist() {
        assertDoesNotThrow(() -> repository.deleteById(-1L));
    }

    @Test
    void delete_shouldDeleteNotification() {
        User user = createUser();
        Notification notification = saveNotification(user);

        repository.delete(notification);

        assertFalse(repository.existsById(notification.getId()));
    }

    @Test
    void deleteAll_shouldDeleteAllNotifications() {
        User user = createUser();

        saveNotification(user);
        saveNotification(user);

        repository.deleteAll();

        assertEquals(0, repository.count());
    }

    @Test
    void existsById_shouldReturnTrueWhenNotificationExists() {
        User user = createUser();
        Notification notification = saveNotification(user);

        assertTrue(repository.existsById(notification.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotificationDoesNotExist() {
        assertFalse(repository.existsById(-1L));
    }

    @Test
    void count_shouldReturnNotificationCount() {
        User user = createUser();

        saveNotification(user);
        saveNotification(user);

        assertEquals(2, repository.count());
    }

    @Test
    void countUnreadByUserId_shouldReturnUnreadNotificationCount() {
        User user = createUser();

        saveNotification(user);
        saveNotification(user);

        Notification read = createNotification(user);
        read.setRead(true);
        repository.save(read);

        assertEquals(2, repository.countUnreadByUserId(user.getId()));
    }

    @Test
    void countUnreadByUserId_shouldReturnZeroWhenNoUnreadNotifications() {
        User user = createUser();

        Notification notification = createNotification(user);
        notification.setRead(true);
        repository.save(notification);

        assertEquals(0, repository.countUnreadByUserId(user.getId()));
    }
}
