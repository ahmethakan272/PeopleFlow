 package org.example.peopleflow.dto.request;

import org.example.peopleflow.enums.NotificationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public class NotificationCreateRequestDto {

    @NotBlank(message = "Bildirim başlığı boş olamaz")
    @Size(max = 150, message = "Bildirim başlığı en fazla 150 karakter olabilir")
    private String title;

    @NotBlank(message = "Bildirim mesajı boş olamaz")
    @Size(max = 1000, message = "Bildirim mesajı en fazla 1000 karakter olabilir")
    private String message;

    @NotNull(message = "Bildirim türü boş olamaz")
    private NotificationType type;

    @NotNull(message = "Kullanıcı seçilmelidir")
    @Positive(message = "Kullanıcı ID pozitif olmalıdır")
    private Long userId;

    public NotificationCreateRequestDto() {
    }

    public NotificationCreateRequestDto(String title, String message,
                                        NotificationType type, Long userId) {
        this.title = title;
        this.message = message;
        this.type = type;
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

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
