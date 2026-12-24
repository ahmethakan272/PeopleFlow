
package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.UserCreateRequestDto;
import org.example.peopleflow.dto.request.UserUpdateRequestDto;
import org.example.peopleflow.dto.response.UserResponseDto;
import org.example.peopleflow.entity.User;

public class UserMapper {

    private UserMapper() {
    }

    // Create DTO -> Entity
    public static User toEntity(UserCreateRequestDto dto) {

        User user = new User();

        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setRoles(dto.getRoles());
        user.setEnabled(dto.isEnabled());

        return user;
    }

    // Update DTO -> Existing Entity
    public static void updateEntity(
            UserUpdateRequestDto dto,
            User user
    ) {
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setRoles(dto.getRoles());
        user.setEnabled(dto.isEnabled());
    }

    // Entity -> Response DTO
    public static UserResponseDto toResponseDto(User user) {

        UserResponseDto dto = new UserResponseDto();

        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRoles(user.getRoles());
        dto.setEnabled(user.isEnabled());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setUpdatedAt(user.getUpdatedAt());

        if (user.getEmployee() != null) {
            dto.setEmployee(
                    EmployeeMapper.toResponseDto(user.getEmployee())
            );
        } else {
            dto.setEmployee(null);
        }

        return dto;
    }
}
