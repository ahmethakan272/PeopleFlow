 package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class PositionCreateRequestDto {

    @NotBlank(message = "Pozisyon başlığı boş olamaz")
    @Size(max = 100, message = "Pozisyon başlığı en fazla 100 karakter olabilir")
    private String title;

    @Size(max = 500, message = "Açıklama en fazla 500 karakter olabilir")
    private String description;

    private boolean active = true;

    public PositionCreateRequestDto() {
    }

    public PositionCreateRequestDto(String title, String description, boolean active) {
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
