 package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.NotificationCreateRequestDto;
import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.dto.response.NotificationResponseDto;
import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.entity.User;

import java.time.LocalDateTime;

public class NotificationMapper {

    public static Notification toEntity(
            NotificationCreateRequestDto dto,
            User user) {

        Notification notification = new Notification();

        notification.setTitle(dto.getTitle());
        notification.setMessage(dto.getMessage());
        notification.setType(dto.getType());
        notification.setUser(user);
        notification.setRead(false);

        return notification;
    }

    public static void updateEntity(
            NotificationUpdateRequestDto dto,
            Notification notification,
            User user) {

        notification.setTitle(dto.getTitle());
        notification.setMessage(dto.getMessage());
        notification.setType(dto.getType());
        notification.setUser(user);

        boolean wasRead = notification.isRead();

        notification.setRead(dto.isRead());

        if (dto.isRead() && !wasRead) {
            notification.setReadAt(LocalDateTime.now());
        } else if (!dto.isRead()) {
            notification.setReadAt(null);
        }
    }

    public static NotificationResponseDto toResponseDto(
            Notification notification) {

        return new NotificationResponseDto(
                notification.getId(),
                notification.getTitle(),
                notification.getMessage(),
                notification.getType(),
                notification.isRead(),
                notification.getReadAt(),
                notification.getUser() != null
                        ? notification.getUser().getId()
                        : null,
                notification.getCreatedAt()
        );
    }
}
