 package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class HolidayCreateRequestDto {

    @NotBlank(message = "Tatil adı boş olamaz")
    @Size(max = 150, message = "Tatil adı en fazla 150 karakter olabilir")
    private String name;

    @NotNull(message = "Başlangıç tarihi boş olamaz")
    private LocalDate startDate;

    @NotNull(message = "Bitiş tarihi boş olamaz")
    private LocalDate endDate;

    private boolean officialHoliday = true;

    @Size(max = 500, message = "Açıklama en fazla 500 karakter olabilir")
    private String description;

    private boolean active = true;

    public HolidayCreateRequestDto() {
    }

    public HolidayCreateRequestDto(String name, LocalDate startDate,
                                   LocalDate endDate, boolean officialHoliday,
                                   String description, boolean active) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.officialHoliday = officialHoliday;
        this.description = description;
        this.active = active;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public boolean isOfficialHoliday() {
        return officialHoliday;
    }

    public void setOfficialHoliday(boolean officialHoliday) {
        this.officialHoliday = officialHoliday;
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
