 package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class PositionUpdateRequestDto {

    @NotNull(message = "Pozisyon başlığı boş olamaz")
    @Size(min = 1, max = 100, message = "Pozisyon başlığı 1-100 karakter arasında olmalıdır")
    private String title;

    @Size(max = 500, message = "Açıklama en fazla 500 karakter olabilir")
    private String description;

    private boolean active;

    public PositionUpdateRequestDto() {
    }

    public PositionUpdateRequestDto(String title, String description, boolean active) {
        this.title = title;
        this.description = description;
        this.active = active;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
