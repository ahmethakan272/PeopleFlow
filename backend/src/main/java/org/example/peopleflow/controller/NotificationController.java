package org.example.peopleflow.controller;

import jakarta.validation.Valid;
import org.example.peopleflow.dto.request.NotificationCreateRequestDto;
import org.example.peopleflow.dto.request.NotificationUpdateRequestDto;
import org.example.peopleflow.dto.response.NotificationResponseDto;
import org.example.peopleflow.service.NotificationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // Create
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<NotificationResponseDto> createNotification(
            @Valid @RequestBody NotificationCreateRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(notificationService.createNotification(dto));
    }

    // Get All
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<List<NotificationResponseDto>> getAllNotifications() {

        return ResponseEntity.ok(
                notificationService.getAllNotifications()
        );
    }

    // Get By ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<NotificationResponseDto> getNotificationById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                notificationService.getNotificationById(id)
        );
    }

    // Get By User ID
    @GetMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<NotificationResponseDto>> getNotificationsByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                notificationService.getNotificationsByUserId(userId)
        );
    }

    // Get By User ID And Read Status
    @GetMapping("/user/{userId}/read")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<NotificationResponseDto>> getNotificationsByUserIdAndRead(
            @PathVariable Long userId,
            @RequestParam boolean read) {

        return ResponseEntity.ok(
                notificationService.getNotificationsByUserIdAndRead(
                        userId, read
                )
        );
    }

    // Get By Type
    @GetMapping("/type")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<List<NotificationResponseDto>> getNotificationsByType(
            @RequestParam String type) {

        return ResponseEntity.ok(
                notificationService.getNotificationsByType(type)
        );
    }

    // Get By User ID And Type
    @GetMapping("/user/{userId}/type")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<NotificationResponseDto>> getNotificationsByUserIdAndType(
            @PathVariable Long userId,
            @RequestParam String type) {

        return ResponseEntity.ok(
                notificationService.getNotificationsByUserIdAndType(
                        userId, type
                )
        );
    }

    // Get Unread Notifications
    @GetMapping("/user/{userId}/unread")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<List<NotificationResponseDto>> getUnreadNotificationsByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                notificationService.getUnreadNotificationsByUserId(userId)
        );
    }

    // Update
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<NotificationResponseDto> updateNotification(
            @PathVariable Long id,
            @Valid @RequestBody NotificationUpdateRequestDto dto) {

        return ResponseEntity.ok(
                notificationService.updateNotification(id, dto)
        );
    }

    // Mark As Read
    @PatchMapping("/{id}/read")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {

        notificationService.markAsRead(id);
        return ResponseEntity.noContent().build();
    }

    // Mark All As Read By User ID
    @PatchMapping("/user/{userId}/read-all")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<Void> markAllAsReadByUserId(
            @PathVariable Long userId) {

        notificationService.markAllAsReadByUserId(userId);
        return ResponseEntity.noContent().build();
    }

    // Delete By ID
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {

        notificationService.deleteNotification(id);
        return ResponseEntity.noContent().build();
    }

    // Delete All
    @DeleteMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Void> deleteAllNotifications() {

        notificationService.deleteAllNotifications();
        return ResponseEntity.noContent().build();
    }

    // Exists By ID
    @GetMapping("/{id}/exists")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {

        return ResponseEntity.ok(
                notificationService.existsById(id)
        );
    }

    // Count All
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<Long> countNotifications() {

        return ResponseEntity.ok(
                notificationService.countNotifications()
        );
    }

    // Count Unread By User ID
    @GetMapping("/user/{userId}/unread/count")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<Long> countUnreadByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                notificationService.countUnreadByUserId(userId)
        );
    }
}
