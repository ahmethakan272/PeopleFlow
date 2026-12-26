 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.NotificationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public class NotificationUpdateRequestDto {

    @NotNull(message = "Bildirim başlığı boş olamaz")
    @Size(min = 1, max = 150, message = "Bildirim başlığı 1-150 karakter arasında olmalıdır")
    private String title;

    @NotNull(message = "Bildirim mesajı boş olamaz")
    @Size(min = 1, max = 1000, message = "Bildirim mesajı 1-1000 karakter arasında olmalıdır")
    private String message;

    @NotNull(message = "Bildirim türü boş olamaz")
    private NotificationType type;

    private boolean read;

    @NotNull(message = "Kullanıcı seçilmelidir")
    @Positive(message = "Kullanıcı ID pozitif olmalıdır")
    private Long userId;

    public NotificationUpdateRequestDto() {
    }

    public NotificationUpdateRequestDto(String title, String message,
                                        NotificationType type, boolean read, Long userId) {
        this.title = title;
        this.message = message;
        this.type = type;
        this.read = read;
        this.userId = userId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public NotificationType getType() {
        return type;
    }

    public void setType(NotificationType type) {
        this.type = type;
    }

    public boolean isRead() {
        return read;
    }

    public void setRead(boolean read) {
        this.read = read;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
