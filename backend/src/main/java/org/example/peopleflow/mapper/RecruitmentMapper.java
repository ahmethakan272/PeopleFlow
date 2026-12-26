package org.example.peopleflow.mapper;

import org.example.peopleflow.dto.request.RecruitmentCreateRequestDto;
import org.example.peopleflow.dto.request.RecruitmentUpdateRequestDto;
import org.example.peopleflow.dto.response.RecruitmentResponseDto;
import org.example.peopleflow.entity.Employee;
import org.example.peopleflow.entity.Position;
import org.example.peopleflow.entity.Recruitment;

public class RecruitmentMapper {

    public static Recruitment toEntity(
            RecruitmentCreateRequestDto dto,
            Position position,
            Employee reviewer) {

        Recruitment recruitment = new Recruitment();

        recruitment.setCandidateFirstName(dto.getCandidateFirstName());
        recruitment.setCandidateLastName(dto.getCandidateLastName());
        recruitment.setEmail(dto.getEmail());
        recruitment.setPhoneNumber(dto.getPhoneNumber());
        recruitment.setAppliedPosition(dto.getAppliedPosition());
        recruitment.setApplicationDate(dto.getApplicationDate());
        recruitment.setInterviewDate(dto.getInterviewDate());
        recruitment.setStatus(dto.getStatus());
        recruitment.setNotes(dto.getNotes());
        recruitment.setPosition(position);
        recruitment.setReviewer(reviewer);

        return recruitment;
    }

    public static void updateEntity(
            RecruitmentUpdateRequestDto dto,
            Recruitment recruitment,
            Position position,
            Employee reviewer) {

        recruitment.setCandidateFirstName(dto.getCandidateFirstName());
        recruitment.setCandidateLastName(dto.getCandidateLastName());
        recruitment.setEmail(dto.getEmail());
        recruitment.setPhoneNumber(dto.getPhoneNumber());
        recruitment.setAppliedPosition(dto.getAppliedPosition());
        recruitment.setApplicationDate(dto.getApplicationDate());
        recruitment.setInterviewDate(dto.getInterviewDate());
        recruitment.setStatus(dto.getStatus());
        recruitment.setNotes(dto.getNotes());
        recruitment.setPosition(position);
        recruitment.setReviewer(reviewer);
    }

    public static RecruitmentResponseDto toResponseDto(Recruitment recruitment) {

        Long positionId = null;
        String positionTitle = null;

        if (recruitment.getPosition() != null) {
            positionId = recruitment.getPosition().getId();
            positionTitle = recruitment.getPosition().getTitle();
        }

        Long reviewerId = null;
        String reviewerName = null;

        if (recruitment.getReviewer() != null) {
            reviewerId = recruitment.getReviewer().getId();
            reviewerName = recruitment.getReviewer().getFirstName()
                    + " " + recruitment.getReviewer().getLastName();
        }

        return new RecruitmentResponseDto(
                recruitment.getId(),
                recruitment.getCandidateFirstName(),
                recruitment.getCandidateLastName(),
                recruitment.getEmail(),
                recruitment.getPhoneNumber(),
                recruitment.getAppliedPosition(),
                recruitment.getApplicationDate(),
                recruitment.getInterviewDate(),
                recruitment.getStatus(),
                recruitment.getNotes(),
                positionId,
                positionTitle,
                reviewerId,
                reviewerName,
                recruitment.getCreatedAt(),
                recruitment.getUpdatedAt()
        );
    }
}
