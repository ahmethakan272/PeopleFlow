package org.example.peopleflow.dto.request;

public class DepartmentUpdateRequestDto {

    private String name;
    private String description;
    private Long managerId;

    public DepartmentUpdateRequestDto() {
    }

    public DepartmentUpdateRequestDto(
            String name,
            String description,
            Long managerId) {

        this.name = name;
        this.description = description;
        this.managerId = managerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getManagerId() {
        return managerId;
    }

    public void setManagerId(Long managerId) {
        this.managerId = managerId;
    }
}
