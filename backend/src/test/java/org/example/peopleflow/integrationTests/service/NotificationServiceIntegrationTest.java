
package org.example.peopleflow.integrationTests.service;

import org.example.peopleflow.dto.request.NotificationCreateRequestDto;
import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.dto.response.NotificationResponseDto;
import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.NotificationType;
import org.example.peopleflow.repository.NotificationRepository;
import org.example.peopleflow.repository.UserRepository;
import org.example.peopleflow.repository.impl.NotificationRepositoryImp;
import org.example.peopleflow.repository.impl.UserRepositoryImp;
import org.example.peopleflow.service.NotificationService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
@Import({
        NotificationService.class,
        NotificationRepositoryImp.class,
        UserRepositoryImp.class
})
class NotificationServiceIntegrationTest {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private UserRepository userRepository;

    // USER HELPER

    private User createUser() {
        String unique = UUID.randomUUID().toString();

        User user = new User(
                "user" + unique.substring(0, 8),
                unique.substring(0, 8) + "@test.com",
                "password"
        );

        return userRepository.save(user);
    }

    // DTO HELPERS

    private NotificationCreateRequestDto createCreateDto(Long userId) {
        return new NotificationCreateRequestDto(
                "Test Notification",
                "This is a test notification",
                NotificationType.GENERAL,
                userId
        );
    }

    private NotificationUpdateRequestDto createUpdateDto(Long userId) {
        return new NotificationUpdateRequestDto(
                "Updated Notification",
                "Updated notification message",
                NotificationType.SYSTEM,
                false,
                userId
        );
    }

    // NOTIFICATION HELPER

    private NotificationResponseDto createNotification(User user) {
        return notificationService.createNotification(
                createCreateDto(user.getId())
        );
    }

    // CREATE

    @Test
    void createNotification_shouldCreateNotification() {
        User user = createUser();

        NotificationResponseDto response =
                notificationService.createNotification(
                        createCreateDto(user.getId())
                );

        assertNotNull(response.getId());
        assertEquals("Test Notification", response.getTitle());
        assertEquals("This is a test notification", response.getMessage());
        assertEquals(NotificationType.GENERAL, response.getType());
        assertEquals(user.getId(), response.getUserId());
        assertFalse(response.isRead());
    }

    @Test
    void createNotification_shouldThrowWhenUserDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.createNotification(
                        createCreateDto(99999L)
                )
        );
    }

    // GET ALL

    @Test
    void getAllNotifications_shouldReturnAllNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        createNotification(user);
        createNotification(anotherUser);

        List<NotificationResponseDto> result =
                notificationService.getAllNotifications();

        assertEquals(2, result.size());
    }

    @Test
    void getAllNotifications_shouldReturnEmptyListWhenNoNotificationsExist() {
        List<NotificationResponseDto> result =
                notificationService.getAllNotifications();

        assertTrue(result.isEmpty());
    }

    // GET BY ID

    @Test
    void getNotificationById_shouldReturnNotification() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        NotificationResponseDto response =
                notificationService.getNotificationById(created.getId());

        assertEquals(created.getId(), response.getId());
        assertEquals(created.getTitle(), response.getTitle());
    }

    @Test
    void getNotificationById_shouldThrowWhenNotificationDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.getNotificationById(99999L)
        );
    }

    // GET BY USER ID

    @Test
    void getNotificationsByUserId_shouldReturnUserNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        createNotification(user);
        createNotification(user);
        createNotification(anotherUser);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserId(user.getId());

        assertEquals(2, result.size());

        assertTrue(
                result.stream().allMatch(
                        notification -> notification.getUserId().equals(user.getId())
                )
        );
    }

    @Test
    void getNotificationsByUserId_shouldReturnEmptyListWhenNoNotificationsExist() {
        User user = createUser();

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserId(user.getId());

        assertTrue(result.isEmpty());
    }

    // GET BY USER ID AND READ STATUS

    @Test
    void getNotificationsByUserIdAndRead_shouldReturnReadNotifications() {
        User user = createUser();

        NotificationResponseDto notification = createNotification(user);

        notificationService.markAsRead(notification.getId());

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserIdAndRead(
                        user.getId(),
                        true
                );

        assertEquals(1, result.size());
        assertTrue(result.get(0).isRead());
    }

    @Test
    void getNotificationsByUserIdAndRead_shouldReturnUnreadNotifications() {
        User user = createUser();

        createNotification(user);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserIdAndRead(
                        user.getId(),
                        false
                );

        assertEquals(1, result.size());
        assertFalse(result.get(0).isRead());
    }

    // GET BY TYPE

    @Test
    void getNotificationsByType_shouldReturnMatchingNotifications() {
        User user = createUser();

        createNotification(user);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByType(
                        NotificationType.GENERAL.name()
                );

        assertEquals(1, result.size());
        assertEquals(NotificationType.GENERAL, result.get(0).getType());
    }

    @Test
    void getNotificationsByType_shouldReturnEmptyListWhenNoMatchExists() {
        User user = createUser();

        createNotification(user);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByType(
                        NotificationType.PAYROLL.name()
                );

        assertTrue(result.isEmpty());
    }

    // GET BY USER ID AND TYPE

    @Test
    void getNotificationsByUserIdAndType_shouldReturnMatchingNotifications() {
        User user = createUser();

        createNotification(user);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserIdAndType(
                        user.getId(),
                        NotificationType.GENERAL.name()
                );

        assertEquals(1, result.size());
        assertEquals(NotificationType.GENERAL, result.get(0).getType());
    }

    @Test
    void getNotificationsByUserIdAndType_shouldReturnEmptyListWhenNoMatchExists() {
        User user = createUser();

        createNotification(user);

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserIdAndType(
                        user.getId(),
                        NotificationType.PAYROLL.name()
                );

        assertTrue(result.isEmpty());
    }

    // GET UNREAD NOTIFICATIONS

    @Test
    void getUnreadNotificationsByUserId_shouldReturnOnlyUnreadNotifications() {
        User user = createUser();

        NotificationResponseDto first = createNotification(user);
        createNotification(user);

        notificationService.markAsRead(first.getId());

        List<NotificationResponseDto> result =
                notificationService.getUnreadNotificationsByUserId(user.getId());

        assertEquals(1, result.size());
        assertFalse(result.get(0).isRead());
    }

    @Test
    void getUnreadNotificationsByUserId_shouldReturnEmptyListWhenAllAreRead() {
        User user = createUser();

        NotificationResponseDto notification = createNotification(user);
        notificationService.markAsRead(notification.getId());

        List<NotificationResponseDto> result =
                notificationService.getUnreadNotificationsByUserId(user.getId());

        assertTrue(result.isEmpty());
    }

    // UPDATE

    @Test
    void updateNotification_shouldUpdateNotification() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        NotificationResponseDto response =
                notificationService.updateNotification(
                        created.getId(),
                        createUpdateDto(user.getId())
                );

        assertEquals("Updated Notification", response.getTitle());
        assertEquals("Updated notification message", response.getMessage());
        assertEquals(NotificationType.SYSTEM, response.getType());
        assertFalse(response.isRead());
        assertEquals(user.getId(), response.getUserId());
    }

    @Test
    void updateNotification_shouldMarkNotificationAsRead() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        NotificationUpdateRequestDto dto =
                new NotificationUpdateRequestDto(
                        "Updated Notification",
                        "Updated message",
                        NotificationType.GENERAL,
                        true,
                        user.getId()
                );

        NotificationResponseDto response =
                notificationService.updateNotification(created.getId(), dto);

        assertTrue(response.isRead());
        assertNotNull(response.getReadAt());
    }

    @Test
    void updateNotification_shouldClearReadAtWhenMarkedAsUnread() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        notificationService.markAsRead(created.getId());

        NotificationUpdateRequestDto dto =
                new NotificationUpdateRequestDto(
                        "Updated Notification",
                        "Updated message",
                        NotificationType.GENERAL,
                        false,
                        user.getId()
                );

        NotificationResponseDto response =
                notificationService.updateNotification(created.getId(), dto);

        assertFalse(response.isRead());
        assertNull(response.getReadAt());
    }

    @Test
    void updateNotification_shouldThrowWhenNotificationDoesNotExist() {
        User user = createUser();

        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.updateNotification(
                        99999L,
                        createUpdateDto(user.getId())
                )
        );
    }

    @Test
    void updateNotification_shouldThrowWhenUserDoesNotExist() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.updateNotification(
                        created.getId(),
                        createUpdateDto(99999L)
                )
        );
    }

    // MARK AS READ

    @Test
    void markAsRead_shouldMarkNotificationAsRead() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        notificationService.markAsRead(created.getId());

        NotificationResponseDto response =
                notificationService.getNotificationById(created.getId());

        assertTrue(response.isRead());
        assertNotNull(response.getReadAt());
    }

    @Test
    void markAsRead_shouldThrowWhenNotificationDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.markAsRead(99999L)
        );
    }

    // MARK ALL AS READ

    @Test
    void markAllAsReadByUserId_shouldMarkAllUserNotificationsAsRead() {
        User user = createUser();

        createNotification(user);
        createNotification(user);

        notificationService.markAllAsReadByUserId(user.getId());

        List<NotificationResponseDto> result =
                notificationService.getNotificationsByUserId(user.getId());

        assertEquals(2, result.size());

        assertTrue(
                result.stream().allMatch(NotificationResponseDto::isRead)
        );
    }

    @Test
    void markAllAsReadByUserId_shouldThrowWhenUserDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.markAllAsReadByUserId(99999L)
        );
    }

    @Test
    void markAllAsReadByUserId_shouldNotChangeOtherUsersNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        createNotification(user);
        createNotification(anotherUser);

        notificationService.markAllAsReadByUserId(user.getId());

        List<NotificationResponseDto> otherNotifications =
                notificationService.getNotificationsByUserId(anotherUser.getId());

        assertEquals(1, otherNotifications.size());
        assertFalse(otherNotifications.get(0).isRead());
    }

    // DELETE

    @Test
    void deleteNotification_shouldDeleteExistingNotification() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        notificationService.deleteNotification(created.getId());

        assertFalse(notificationService.existsById(created.getId()));
    }

    @Test
    void deleteNotification_shouldThrowWhenNotificationDoesNotExist() {
        assertThrows(
                IllegalArgumentException.class,
                () -> notificationService.deleteNotification(99999L)
        );
    }

    @Test
    void deleteAllNotifications_shouldDeleteAllNotifications() {
        User user = createUser();
        User anotherUser = createUser();

        createNotification(user);
        createNotification(anotherUser);

        notificationService.deleteAllNotifications();

        assertEquals(0, notificationService.countNotifications());
    }

    // EXISTS

    @Test
    void existsById_shouldReturnTrueWhenNotificationExists() {
        User user = createUser();
        NotificationResponseDto created = createNotification(user);

        assertTrue(notificationService.existsById(created.getId()));
    }

    @Test
    void existsById_shouldReturnFalseWhenNotificationDoesNotExist() {
        assertFalse(notificationService.existsById(99999L));
    }

    // COUNT

    @Test
    void countNotifications_shouldReturnTotalCount() {
        User user = createUser();
        User anotherUser = createUser();

        createNotification(user);
        createNotification(anotherUser);

        assertEquals(2, notificationService.countNotifications());
    }

    @Test
    void countUnreadByUserId_shouldReturnUnreadNotificationCount() {
        User user = createUser();

        NotificationResponseDto first = createNotification(user);
        createNotification(user);

        notificationService.markAsRead(first.getId());

        assertEquals(
                1,
                notificationService.countUnreadByUserId(user.getId())
        );
    }

    @Test
    void countUnreadByUserId_shouldReturnZeroWhenAllNotificationsAreRead() {
        User user = createUser();

        NotificationResponseDto notification = createNotification(user);
        notificationService.markAsRead(notification.getId());

        assertEquals(
                0,
                notificationService.countUnreadByUserId(user.getId())
        );
    }
}
