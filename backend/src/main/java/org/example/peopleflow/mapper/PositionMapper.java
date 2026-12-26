package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import org.example.peopleflow.dto.response.PositionResponseDto;
import org.example.peopleflow.entity.Position;

public class PositionMapper {

    public static Position toEntity(PositionCreateRequestDto dto) {

        Position position = new Position();

        position.setTitle(dto.getTitle());
        position.setDescription(dto.getDescription());
        position.setActive(dto.isActive());

        return position;
    }

    public static void updateEntity(
            PositionUpdateRequestDto dto,
            Position position) {

        position.setTitle(dto.getTitle());
        position.setDescription(dto.getDescription());
        position.setActive(dto.isActive());
    }

    public static PositionResponseDto toResponseDto(Position position) {

        return new PositionResponseDto(
                position.getId(),
                position.getTitle(),
                position.getDescription(),
                position.isActive(),
                position.getCreatedAt(),
                position.getUpdatedAt()
        );
    }
}
