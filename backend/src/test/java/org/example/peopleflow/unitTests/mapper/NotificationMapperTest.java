package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.NotificationCreateRequestDto;
import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.dto.response.NotificationResponseDto;
import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.enums.NotificationType;
import org.example.peopleflow.mapper.NotificationMapper;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class NotificationMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        User user = new User();
        user.setId(1L);

        NotificationCreateRequestDto dto = new NotificationCreateRequestDto(
                "Test Bildirimi",
                "Test mesajı",
                NotificationType.values()[0],
                1L
        );

        Notification notification = NotificationMapper.toEntity(dto, user);

        assertEquals("Test Bildirimi", notification.getTitle());
        assertEquals("Test mesajı", notification.getMessage());
        assertEquals(NotificationType.values()[0], notification.getType());
        assertEquals(user, notification.getUser());
    }

    @Test
    void shouldUpdateExistingEntity() {
        User user = new User();
        user.setId(1L);

        Notification notification = new Notification();

        NotificationUpdateRequestDto dto = new NotificationUpdateRequestDto(
                "Güncel Bildirim",
                "Güncel mesaj",
                NotificationType.values()[0],
                true,
                1L
        );

        NotificationMapper.updateEntity(dto, notification, user);

        assertEquals("Güncel Bildirim", notification.getTitle());
        assertEquals("Güncel mesaj", notification.getMessage());
        assertEquals(NotificationType.values()[0], notification.getType());
        assertEquals(user, notification.getUser());
        assertTrue(notification.isRead());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        User user = new User();
        user.setId(1L);

        Notification notification = new Notification();
        notification.setId(10L);
        notification.setTitle("Test Bildirimi");
        notification.setMessage("Test mesajı");
        notification.setType(NotificationType.values()[0]);
        notification.setRead(true);
        notification.setUser(user);

        NotificationResponseDto dto =
                NotificationMapper.toResponseDto(notification);

        assertEquals(10L, dto.getId());
        assertEquals("Test Bildirimi", dto.getTitle());
        assertEquals("Test mesajı", dto.getMessage());
        assertEquals(NotificationType.values()[0], dto.getType());
        assertTrue(dto.isRead());
        assertEquals(1L, dto.getUserId());
    }
}