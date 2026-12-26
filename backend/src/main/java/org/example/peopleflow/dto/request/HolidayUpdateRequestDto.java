 package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class HolidayUpdateRequestDto {

    @NotNull(message = "Tatil adı boş olamaz")
    @Size(min = 1, max = 150, message = "Tatil adı 1-150 karakter arasında olmalıdır")
    private String name;

    @NotNull(message = "Başlangıç tarihi boş olamaz")
    private LocalDate startDate;

    @NotNull(message = "Bitiş tarihi boş olamaz")
    private LocalDate endDate;

    private boolean officialHoliday;

    @Size(max = 500, message = "Açıklama en fazla 500 karakter olabilir")
    private String description;

    private boolean active;

    public HolidayUpdateRequestDto() {
    }

    public HolidayUpdateRequestDto(String name, LocalDate startDate,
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
