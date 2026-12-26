 package org.example.peopleflow.service;

import org.example.peopleflow.dto.request.NotificationCreateRequestDto;
import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.dto.response.NotificationResponseDto;
import org.example.peopleflow.entity.Notification;
import org.example.peopleflow.entity.User;
import org.example.peopleflow.mapper.NotificationMapper;
import org.example.peopleflow.repository.NotificationRepository;
import org.example.peopleflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    // Create
    public NotificationResponseDto createNotification(
            NotificationCreateRequestDto dto) {

        User user = findUser(dto.getUserId());

        Notification notification =
                NotificationMapper.toEntity(dto, user);

        return NotificationMapper.toResponseDto(
                notificationRepository.save(notification)
        );
    }

    // Get All
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getAllNotifications() {
        return notificationRepository.findAll()
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By ID
    @Transactional(readOnly = true)
    public NotificationResponseDto getNotificationById(Long id) {
        return NotificationMapper.toResponseDto(findNotification(id));
    }

    // Get By User ID
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getNotificationsByUserId(
            Long userId) {

        return notificationRepository.findByUserId(userId)
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By User ID And Read Status
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getNotificationsByUserIdAndRead(
            Long userId,
            boolean read) {

        return notificationRepository.findByUserIdAndRead(userId, read)
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By Type
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getNotificationsByType(
            String type) {

        return notificationRepository.findByType(type)
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get By User ID And Type
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getNotificationsByUserIdAndType(
            Long userId,
            String type) {

        return notificationRepository.findByUserIdAndType(userId, type)
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Get Unread Notifications
    @Transactional(readOnly = true)
    public List<NotificationResponseDto> getUnreadNotificationsByUserId(
            Long userId) {

        return notificationRepository.findUnreadByUserId(userId)
                .stream()
                .map(NotificationMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Update
    public NotificationResponseDto updateNotification(
            Long id,
            NotificationUpdateRequestDto dto) {

        Notification notification = findNotification(id);
        User user = findUser(dto.getUserId());

        NotificationMapper.updateEntity(dto, notification, user);

        return NotificationMapper.toResponseDto(
                notificationRepository.update(notification)
        );
    }

    // Mark As Read
    public void markAsRead(Long id) {
        findNotification(id);
        notificationRepository.markAsRead(id);
    }

    // Mark All As Read By User ID
    public void markAllAsReadByUserId(Long userId) {
        findUser(userId);
        notificationRepository.markAllAsReadByUserId(userId);
    }

    // Delete By ID
    public void deleteNotification(Long id) {
        findNotification(id);
        notificationRepository.deleteById(id);
    }

    // Delete All
    public void deleteAllNotifications() {
        notificationRepository.deleteAll();
    }

    // Exists By ID
    @Transactional(readOnly = true)
    public boolean existsById(Long id) {
        return notificationRepository.existsById(id);
    }

    // Count All
    @Transactional(readOnly = true)
    public long countNotifications() {
        return notificationRepository.count();
    }

    // Count Unread By User ID
    @Transactional(readOnly = true)
    public long countUnreadByUserId(Long userId) {
        return notificationRepository.countUnreadByUserId(userId);
    }

    // Helper: Find Notification
    private Notification findNotification(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Notification not found with ID: " + id
                ));
    }

    // Helper: Find User
    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "User not found with ID: " + userId
                ));
    }
}
