package org.example.peopleflow.unitTests.mapper;

import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.dto.response.RecruitmentResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.Recruitment;
import org.example.peopleflow.enums.RecruitmentStatus;
import org.example.peopleflow.mapper.RecruitmentMapper;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class RecruitmentMapperTest {

    @Test
    void shouldMapCreateRequestDtoToEntity() {
        Position position = new Position();
        position.setId(1L);
        position.setTitle("Software Developer");

        Employee reviewer = new Employee();
        reviewer.setId(2L);

        RecruitmentCreateRequestDto dto = new RecruitmentCreateRequestDto();
        dto.setCandidateFirstName("Ahmet");
        dto.setCandidateLastName("Yılmaz");
        dto.setEmail("ahmet@example.com");
        dto.setPhoneNumber("05551234567");
        dto.setAppliedPosition("Software Developer");
        dto.setApplicationDate(LocalDate.of(2026, 12, 1));
        dto.setInterviewDate(LocalDate.of(2026, 12, 15));
        dto.setStatus(RecruitmentStatus.APPLIED);
        dto.setNotes("İlk başvuru");

        Recruitment recruitment = RecruitmentMapper.toEntity(dto, position, reviewer);

        assertEquals("Ahmet", recruitment.getCandidateFirstName());
        assertEquals("Yılmaz", recruitment.getCandidateLastName());
        assertEquals("ahmet@example.com", recruitment.getEmail());
        assertEquals("05551234567", recruitment.getPhoneNumber());
        assertEquals("Software Developer", recruitment.getAppliedPosition());
        assertEquals(LocalDate.of(2026, 12, 1), recruitment.getApplicationDate());
        assertEquals(LocalDate.of(2026, 12, 15), recruitment.getInterviewDate());
        assertEquals(RecruitmentStatus.APPLIED, recruitment.getStatus());
        assertEquals("İlk başvuru", recruitment.getNotes());
        assertEquals(position, recruitment.getPosition());
        assertEquals(reviewer, recruitment.getReviewer());
    }

    @Test
    void shouldUpdateExistingEntity() {
        Recruitment recruitment = new Recruitment();

        Position position = new Position();
        position.setId(3L);
        position.setTitle("Backend Developer");

        Employee reviewer = new Employee();
        reviewer.setId(4L);

        RecruitmentUpdateRequestDto dto = new RecruitmentUpdateRequestDto();
        dto.setCandidateFirstName("Mehmet");
        dto.setCandidateLastName("Demir");
        dto.setEmail("mehmet@example.com");
        dto.setPhoneNumber("05559876543");
        dto.setAppliedPosition("Backend Developer");
        dto.setApplicationDate(LocalDate.of(2026, 11, 1));
        dto.setInterviewDate(LocalDate.of(2026, 11, 20));
        dto.setStatus(RecruitmentStatus.values()[0]);
        dto.setNotes("Güncellenmiş başvuru");

        RecruitmentMapper.updateEntity(dto, recruitment, position, reviewer);

        assertEquals("Mehmet", recruitment.getCandidateFirstName());
        assertEquals("Demir", recruitment.getCandidateLastName());
        assertEquals("mehmet@example.com", recruitment.getEmail());
        assertEquals("05559876543", recruitment.getPhoneNumber());
        assertEquals("Backend Developer", recruitment.getAppliedPosition());
        assertEquals(LocalDate.of(2026, 11, 1), recruitment.getApplicationDate());
        assertEquals(LocalDate.of(2026, 11, 20), recruitment.getInterviewDate());
        assertEquals(RecruitmentStatus.values()[0], recruitment.getStatus());
        assertEquals("Güncellenmiş başvuru", recruitment.getNotes());
        assertEquals(position, recruitment.getPosition());
        assertEquals(reviewer, recruitment.getReviewer());
    }

    @Test
    void shouldMapEntityToResponseDto() {
        Position position = new Position();
        position.setId(1L);
        position.setTitle("Software Developer");

        Employee reviewer = new Employee();
        reviewer.setId(2L);
        reviewer.setFirstName("Mehmet");
        reviewer.setLastName("Demir");

        Recruitment recruitment = new Recruitment();
        recruitment.setId(10L);
        recruitment.setCandidateFirstName("Ahmet");
        recruitment.setCandidateLastName("Yılmaz");
        recruitment.setEmail("ahmet@example.com");
        recruitment.setPhoneNumber("05551234567");
        recruitment.setAppliedPosition("Software Developer");
        recruitment.setApplicationDate(LocalDate.of(2026, 12, 1));
        recruitment.setInterviewDate(LocalDate.of(2026, 12, 15));
        recruitment.setStatus(RecruitmentStatus.APPLIED);
        recruitment.setNotes("İlk başvuru");
        recruitment.setPosition(position);
        recruitment.setReviewer(reviewer);

        RecruitmentResponseDto dto = RecruitmentMapper.toResponseDto(recruitment);

        assertEquals(10L, dto.getId());
        assertEquals("Ahmet", dto.getCandidateFirstName());
        assertEquals("Yılmaz", dto.getCandidateLastName());
        assertEquals("ahmet@example.com", dto.getEmail());
        assertEquals("05551234567", dto.getPhoneNumber());
        assertEquals("Software Developer", dto.getAppliedPosition());
        assertEquals(LocalDate.of(2026, 12, 1), dto.getApplicationDate());
        assertEquals(LocalDate.of(2026, 12, 15), dto.getInterviewDate());
        assertEquals(RecruitmentStatus.APPLIED, dto.getStatus());
        assertEquals("İlk başvuru", dto.getNotes());

        assertEquals(1L, dto.getPositionId());
        assertEquals("Software Developer", dto.getPositionTitle());

        assertEquals(2L, dto.getReviewerId());
        assertEquals("Mehmet Demir", dto.getReviewerName());

        assertNull(dto.getCreatedAt());
        assertNull(dto.getUpdatedAt());
    }
}