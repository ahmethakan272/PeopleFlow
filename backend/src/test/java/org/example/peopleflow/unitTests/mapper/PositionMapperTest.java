package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.PositionCreateRequestDto;
import org.example.peopleflow.dto.request.PositionUpdateRequestDto;
import org.example.peopleflow.dto.response.PositionResponseDto;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.mapper.PositionMapper;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PositionMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        PositionCreateRequestDto dto = new PositionCreateRequestDto();
        dto.setTitle("Software Developer");
        dto.setDescription("Yazılım geliştirme pozisyonu");
        dto.setActive(true);

        Position position = PositionMapper.toEntity(dto);

        assertEquals("Software Developer", position.getTitle());
        assertEquals("Yazılım geliştirme pozisyonu", position.getDescription());
        assertTrue(position.isActive());
    }

    @Test
    void shouldUpdateExistingEntity() {
        Position position = new Position();
        position.setTitle("Junior Developer");
        position.setDescription("Eski açıklama");
        position.setActive(true);

        PositionUpdateRequestDto dto = new PositionUpdateRequestDto();
        dto.setTitle("Senior Developer");
        dto.setDescription("Güncellenmiş açıklama");
        dto.setActive(false);

        PositionMapper.updateEntity(dto, position);

        assertEquals("Senior Developer", position.getTitle());
        assertEquals("Güncellenmiş açıklama", position.getDescription());
        assertFalse(position.isActive());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Position position = new Position();
        position.setId(1L);
        position.setTitle("Software Developer");
        position.setDescription("Yazılım geliştirme pozisyonu");
        position.setActive(true);

        PositionResponseDto dto = PositionMapper.toResponseDto(position);

        assertEquals(1L, dto.getId());
        assertEquals("Software Developer", dto.getTitle());
        assertEquals("Yazılım geliştirme pozisyonu", dto.getDescription());
        assertTrue(dto.isActive());
        assertNull(dto.getCreatedAt());
        assertNull(dto.getUpdatedAt());
    }
}